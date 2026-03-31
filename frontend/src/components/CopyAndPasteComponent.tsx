import { useContext, useState } from "react";
import { TextFromImageContext } from "../contexts/textFromImageContext";
import type { getTextFromImageResponse } from "../services/getTextFromImage";

function CopyAndPaste() {
  const [copied, setCopied] = useState(false);

  const context = useContext(TextFromImageContext);
    if (!context) {
      throw new Error("Context não encontrado");
    }
  
    const { data } = context;

  const handleClick = (data: getTextFromImageResponse) => {
    const text = `
${data.sku} - ${data.nome}
Valor da Venda: R$ ${data.valor_venda}
Margem: ${data.margem} ${data.margem.startsWith("-") ? " 🔴" : " 🟢"}
SIMPLES Federal: ${data.simples_federal}
    `;

    navigator.clipboard.writeText(text);

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 150);
  };

  if (!data) {
    return null
  }

  return (
    <section
      className={`w-[98%] ml-auto mr-auto p-5 hover:cursor-pointer rounded-lg text-white ${copied ? "bg-amber-600" : "bg-neutral-900"}`}
      onClick={() => handleClick(data)}
    >
      <h1> {data.sku} - {data.nome} </h1>
      <h1>Valor da Venda: R$ {data.valor_venda} </h1>
      <h1>Margem: {data.margem} {data.margem.startsWith("-") ? " 🔴" : " 🟢"} </h1>
      <h1>SIMPLES Federal: {data.simples_federal} </h1>
    </section>
  );
}

export default CopyAndPaste;
