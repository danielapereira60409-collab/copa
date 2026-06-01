
export default function JogadorCard({ jogador }) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 duration-300">
      <img
        src={jogador.foto}
        alt={jogador.nome}
        className="w-full h-72 object-cover"
      />

      <div className="p-4">
        <h2 className="text-xl font-bold">
          {jogador.nome}
        </h2>

        <p>
          <strong>Idade:</strong> {jogador.idade} anos
        </p>

        <p>
          <strong>Posição:</strong> {jogador.posicao}
        </p>

        <p>
          <strong>Time Atual:</strong> {jogador.time}
        </p>
      </div>
    </div>
  );
}