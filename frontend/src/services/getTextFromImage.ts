export type getTextFromImageResponse = {
    sku: string,
    nome: string,
    simples_federal: string,
    valor_venda: number,
    margem: string,
}

export const getTextFromImage = async (image: File): Promise<getTextFromImageResponse> => {
  const formData = new FormData();
  formData.append("image", image);
  return await fetch("http://localhost:5000/uploads", {
    method: "POST",
    body: formData
  }).then((response) => {
    return response.json()
  });
};
