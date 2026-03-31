import { useContext, useState, type SubmitEventHandler } from "react";
import { getTextFromImage } from "../services/getTextFromImage";
import { TextFromImageContext } from "../contexts/textFromImageContext";

function ReceiveImage() {
  const [image, setImage] = useState<File | null>(null);
  const [drag, setDrag] = useState<boolean>(false);
  const [isPending, setIsPending] = useState<boolean>(false);
  const context = useContext(TextFromImageContext);
  if (!context) {
    throw new Error("Context não encontrado");
  }

  const { setData } = context;

  const handleGetTextFromImage: SubmitEventHandler<HTMLFormElement> = async (
    e,
  ) => {
    e.preventDefault();
    if (!image) {
      return;
    }
    try {
      setIsPending(true);
      const data = await getTextFromImage(image);
      setData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <form
      className="min-h-[60vh] flex flex-col items-center justify-evenly text-white mb-2"
      onSubmit={handleGetTextFromImage}
    >
      <h1 className="text-2xl mb-2">Calculo margem ecommerce ML</h1>
      <section>
        <div
          className={`border-dashed rounded mb-4 p-1 hover:cursor-pointer ${drag ? "border-amber-600 border-dashed border bg-amber-600/40" : "border"}`}
          onPaste={(e) => {
            setImage(e.clipboardData.files[0]);
          }}
          onDragOver={(e) => {
            e.preventDefault();
            setDrag(true);
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => {
            e.preventDefault();
            setImage(e.dataTransfer.files[0]);
            setDrag(false);
          }}
        >
          {image ? (
            <img src={URL.createObjectURL(image)} />
          ) : (
            <span className="block py-40 px-64">
              Arreste uma imagem ou cole (Control + V)
            </span>
          )}
        </div>

        {image && (
          <div className="w-full flex items-center justify-center gap-2">
            <button
              className={`flex-1 p-2 rounded-lg flex items-center justify-center gap-1 ${isPending ? "bg-amber-600/60" : " bg-amber-600"}`}
              type="submit"
            >
              {isPending ? (
                <p>Carregando...</p>
              ) : (
                <>
                  <img
                    src="/scan-text.svg"
                    alt="extrair texto"
                    className="w-6"
                  />
                  Extrair texto
                </>
              )}
            </button>
            <button
              type="button"
              className="border p-2 rounded-lg flex items-center justify-center gap-1"
              onClick={() => setImage(null)}
            >
              <img src="/rotate.svg" alt="icone de limpar" className="w-4" />
              Limpar
            </button>
          </div>
        )}
      </section>
    </form>
  );
}

export default ReceiveImage;
