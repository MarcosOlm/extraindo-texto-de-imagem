from ocr import extrair_dados
from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np

app = Flask(__name__)
CORS(app)

@app.route('/uploads', methods=['POST'])
def get_text_from_image():
    file = request.files.get('image')
    if not file:
        return jsonify({'error': 'Nenhuma imagem enviada'}), 400
    image = np.frombuffer(file.read(), np.uint8)
    res = extrair_dados(image)
    return jsonify({"sku": res.sku, "nome": res.nome, "valor_venda": res.valor_venda, "margem": res.margem, "simples_federal": res.simples_federal}), 200

if __name__ == '__main__':
    app.run(debug=False, host="0.0.0.0")