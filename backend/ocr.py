import cv2
import pytesseract
import re
from Produto import Produto

def extrair_dados(image_path):
    # Processamento de imagem otimizado
    img = cv2.imdecode(image_path, cv2.IMREAD_GRAYSCALE)
    img = cv2.resize(img, None, fx=2, fy=2, interpolation=cv2.INTER_CUBIC)
    _, thresh = cv2.threshold(img, 150, 255, cv2.THRESH_BINARY)
    
    df = pytesseract.image_to_data(thresh, lang='por', output_type=pytesseract.Output.DATAFRAME)
    dados = df.dropna(subset=['text']).query("text.str.strip() != ''").to_dict('records')
    textos = [str(d['text']) for d in dados]

    # 1. SKU e Nome (Primeira linha)
    y_topo = dados[0]['top']
    cabecalho = [d['text'] for d in dados if abs(d['top'] - y_topo) < 5] # Margem de erro de 5px
    
    # 2. Extração com Filtro de Regex (Apenas o que parece preço ou porcentagem)
    # Regex explica: números com vírgula, pontos ou sinal de %
    padrao_financeiro = re.compile(r'^-?\d+([.,]\d+)*%?$')
    
    try:
        # Simples Federal
        idx_fed = textos.index("Federal")
        simples = next(t for t in textos[idx_fed+1:] if padrao_financeiro.match(t))

        # Valor Venda e Margem (Pós "Líquido")
        idx_liq = textos.index("Líquido")
        # Filtramos apenas o que é número/porcentagem ignorando ruídos como "[tá" ou "2"
        candidatos = [t for t in textos[idx_liq+2:] if padrao_financeiro.match(t)]
        
        venda = candidatos[0] if len(candidatos) > 0 else "N/D"
        margem = candidatos[1] if len(candidatos) > 1 else "N/D"
        
    except (ValueError, StopIteration):
        simples, venda, margem = "Erro", "Erro", "Erro"

    return Produto(cabecalho[0], " ".join(cabecalho[1:]), venda, margem, simples)