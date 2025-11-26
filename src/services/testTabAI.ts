/*hf_api_key = userdata.get('HF_TOKEN')

client = InferenceClient(
    provider="fireworks-ai",
    api_key=  hf_api_key,
)

user_question = input("Digite sua pergunta: ")

# Enviar a pergunta para o modelo
completion = client.chat.completions.create(
    model="openai/gpt-oss-20b",
    messages=[
        {
            "role": "user",
            "content": user_question
        }
    ],
)

# Exibir a resposta
print("Resposta do modelo:", completion.choices[0].message) */