import Header from "../componentes/header"; 
import Footer from "../componentes/footer";
import JogadorCard from "../componentes/jogadorcard";
import jogadores from "../componentes/jogadores";

const listaJogadores = Array.isArray(jogadores) ? jogadores : [];

export default function Home() {
  return (
    <div className="bg-gray-100 min-h-screen">

      <Header />
    
      <section className="max-w-7xl mx-auto p-8">
  
        <h2 className="text-3xl font-bold text-center mb-10 text-green-700">
          Jogadores Convocados
        </h2>

        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-8 text-black">

          {listaJogadores.map((jogador) => (
            <JogadorCard
              key={jogador.id}
              jogador={jogador}
            />
          ))}

        </div>

      </section>
         
      <Footer />

    </div>
  );
}