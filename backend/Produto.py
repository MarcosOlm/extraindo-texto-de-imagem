class Produto:
    def __init__(self, sku='', nome='', valor_venda='', margem='', simples_federal=''):
        self.sku, self.nome = sku, nome
        self.valor_venda, self.margem, self.simples_federal = valor_venda, margem, simples_federal
    
    def __str__(self):
        return (f"SKU: {self.sku}\nNome: {self.nome}\n"
                f"Valor da venda: {self.valor_venda}\n"
                f"Margem: {self.margem}\n"
                f"SIMPLES Federal: {self.simples_federal}")