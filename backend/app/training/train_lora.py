
import argparse
from pathlib import Path

import datasets
import torch
from peft import LoraConfig, get_peft_model, prepare_model_for_kbit_training
from transformers import (
    AutoModelForCausalLM,
    AutoTokenizer,
    TrainingArguments,
    BitsAndBytesConfig,
)
from trl import SFTTrainer


def parse_args():
    parser = argparse.ArgumentParser(description="FinXplain LoRA fine-tuning")
    parser.add_argument(
        "--base_model",
        type=str,
        default="mistralai/Mistral-7B-v0.1",
        help="Hugging Face model id or path",
    )
    parser.add_argument(
        "--dataset",
        type=str,
        default="",
        help="Path to JSON file with financial Q&A pairs (text or question/answer)",
    )
    parser.add_argument(
        "--output_dir",
        type=str,
        default="./finxplain-lora",
        help="LoRA adapter output path",
    )
    parser.add_argument("--epochs", type=int, default=3)
    parser.add_argument("--lr", type=float, default=2e-5)
    parser.add_argument(
        "--use_4bit",
        action="store_true",
        help="Load base model in 4-bit for lower GPU memory",
    )
    return parser.parse_args()


def get_lora_config() -> LoraConfig:
    """LoRA config for causal LM: low-rank adaptation of attention projections."""
    return LoraConfig(
        r=8,  # Rank of the low-rank matrices 
        lora_alpha=16,  # Scaling factor for LoRA 
        target_modules=["q_proj", "v_proj"],  # Mistral attention projection layers
        task_type="CAUSAL_LM",
        lora_dropout=0.05,
        bias="none",
    )


def load_or_mock_dataset(data_path: str | None):
   
    if data_path and Path(data_path).exists():
        dataset = datasets.load_dataset("json", data_files=data_path, split="train")
        if "text" not in dataset.column_names and "question" in dataset.column_names and "answer" in dataset.column_names:
            def to_text(ex):
                return {"text": f"Question: {ex['question']}\nAnswer: {ex['answer']}"}
            dataset = dataset.map(to_text, remove_columns=[c for c in dataset.column_names if c != "text"])
        return dataset
    mock_data = {
        "text": [
            "Question: What is an emergency fund?\nAnswer: An emergency fund is savings set aside to cover 3–6 months of essential expenses in case of job loss or unexpected costs.",
            "Question: What is dollar-cost averaging?\nAnswer: Dollar-cost averaging (DCA) means investing a fixed amount at regular intervals to reduce the impact of volatility.",
            "Question: What is a PE ratio?\nAnswer: The price-to-earnings (PE) ratio is the share price divided by earnings per share, used to value a company relative to earnings.",
        ]
    }
    return datasets.Dataset.from_dict(mock_data)


def main():
    args = parse_args()

    base_model_id = args.base_model or "mistralai/Mistral-7B-v0.1"

    model_kwargs = {}
    if args.use_4bit:
        model_kwargs["quantization_config"] = BitsAndBytesConfig(
            load_in_4bit=True,
            bnb_4bit_compute_dtype=torch.bfloat16,
            bnb_4bit_use_double_quant=True,
            bnb_4bit_quant_type="nf4",
        )
    model_kwargs["torch_dtype"] = torch.bfloat16
    model_kwargs["device_map"] = "auto"
    model_kwargs["trust_remote_code"] = True

    tokenizer = AutoTokenizer.from_pretrained(base_model_id, trust_remote_code=True)
    model = AutoModelForCausalLM.from_pretrained(base_model_id, **model_kwargs)

    if getattr(model, "is_loaded_in_4bit", lambda: False)():
        model = prepare_model_for_kbit_training(model)
    model = get_peft_model(model, get_lora_config())
    model.print_trainable_parameters()

    dataset = load_or_mock_dataset(args.dataset)

    training_args = TrainingArguments(
        output_dir=args.output_dir,
        per_device_train_batch_size=4,
        num_train_epochs=args.epochs,
        learning_rate=args.lr,
        fp16=False,
        bf16=True,
        gradient_accumulation_steps=2,
        logging_steps=10,
        save_strategy="epoch",
        warmup_ratio=0.05,
        report_to="none",
    )

    trainer = SFTTrainer(
        model=model,
        args=training_args,
        train_dataset=dataset,
        dataset_text_field="text",
        max_seq_length=512,
        tokenizer=tokenizer,
        packing=False,
    )

    trainer.train()
    trainer.save_model(args.output_dir)
    tokenizer.save_pretrained(args.output_dir)
    print(f"LoRA adapter and tokenizer saved to {args.output_dir}")


if __name__ == "__main__":
    main()
