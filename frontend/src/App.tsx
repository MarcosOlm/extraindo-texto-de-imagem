import CopyAndPaste from "./components/CopyAndPasteComponent";
import ReceiveImage from "./components/ReceiveImageComponent";
import TextFromImageProvider from "./components/TextFromImageProvider";

function App() {
  return (
    <TextFromImageProvider>
      <main className="w-full min-h-screen bg-neutral-800 py-10">
        <picture className="w-full flex items-center justify-center mb-20">
          <img src="/tocmix-brand.webp" alt="tocmix logo" className="w-[40%]" />
        </picture>

        <section className="w-[80%] bg-neutral-900/40 ml-auto mr-auto rounded-lg border-l-4 border-amber-600 py-5">
          <ReceiveImage />
          <CopyAndPaste />
        </section>
      </main>
    </TextFromImageProvider>
  );
}

export default App;
