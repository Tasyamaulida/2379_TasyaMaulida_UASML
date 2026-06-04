import json
import io
import torch
import torch.nn as nn

from PIL import Image
from torchvision import models
import torchvision.transforms as transforms


class InsectClassifier:

    def __init__(self, model_path, classes_path):

        # Load class names
        with open(classes_path, "r") as f:
            self.class_names = json.load(f)

        self.num_classes = len(self.class_names)

        # Build model architecture
        self.model = models.efficientnet_b2(weights=None)

        self.model.classifier[1] = nn.Linear(
            self.model.classifier[1].in_features,
            self.num_classes
        )

        # Device
        self.device = torch.device(
            "cuda" if torch.cuda.is_available()
            else "cpu"
        )

        # Load weights
        self.model.load_state_dict(
            torch.load(
                model_path,
                map_location=self.device
            )
        )

        self.model.to(self.device)
        self.model.eval()

        # Transform
        self.transform = transforms.Compose([
            transforms.Resize((224, 224)),
            transforms.ToTensor(),
            transforms.Normalize(
                mean=[0.485, 0.456, 0.406],
                std=[0.229, 0.224, 0.225]
            )
        ])

    def predict(self, image_bytes, top_k=3):

        image = Image.open(
            io.BytesIO(image_bytes)
        ).convert("RGB")

        image = self.transform(image)

        image = image.unsqueeze(0).to(
            self.device
        )

        with torch.no_grad():

            outputs = self.model(image)

            probabilities = torch.softmax(
                outputs,
                dim=1
            )

            top_probs, top_indices = torch.topk(
                probabilities,
                top_k
            )

        predictions = []

        for prob, idx in zip(
            top_probs[0],
            top_indices[0]
        ):

            predictions.append({
                "class_name":
                    self.class_names[idx.item()],
                "confidence":
                    round(
                        prob.item() * 100,
                        2
                    )
            })

        return predictions