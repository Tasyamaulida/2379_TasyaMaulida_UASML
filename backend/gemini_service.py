import os
from google import genai
from google.genai import types

class GeminiExpert:

    def __init__(self, api_key: str):

        self.client = genai.Client(
            api_key=api_key
        )

    def get_insect_info(self, insect_name: str) -> str:

        prompt = f"""
        Berdasarkan hasil identifikasi gambar, serangga ini adalah "{insect_name}".

        Tolong berikan informasi detail dengan format yang rapi dan menarik:

        - Nama Ilmiah:
        - Nama Umum:
        - Spesies:
        - Genus:
        - Famili:
        - Habitat:
        - Fun Fact: (Berikan 1 atau 2 fakta unik yang jarang diketahui)

        Berikan jawaban langsung tanpa basa-basi pengantar.
        """

        contents = [
            {
                "role": "user",
                "parts": [{"text": prompt}]
            }
        ]

        generate_content_config = types.GenerateContentConfig(
            temperature=0.5,
            max_output_tokens=1024
        )

        response_text = ""

        for chunk in self.client.models.generate_content_stream(
            model="gemini-2.5-flash-lite",
            contents=contents,
            config=generate_content_config,
        ):

            if chunk.text:
                response_text += chunk.text

        return response_text