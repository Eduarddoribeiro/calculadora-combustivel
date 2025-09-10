import { useState } from "react";

const InputField = ({ label, value, onChange }) => (
  <div className="flex flex-col items-center mb-4 w-full">
    <label className="mb-1 text-sm font-medium text-gray-700 w-full max-w-xs text-left">
      {label}
    </label>
    <input
      type="number"
      value={value}
      onChange={onChange}
      className="border border-gray-300 p-2 rounded-lg w-full max-w-xs"
    />
  </div>
);

function App() {
  const [km, setKm] = useState("");
  const [litros, setLitros] = useState("");
  const [precoPorLitro, setPrecoPorLitro] = useState("");
  const [resultadoConsumo, setResultadoConsumo] = useState(null);
  const [resultadoCusto, setResultadoCusto] = useState(null);
  const [modo, setModo] = useState("consumo");
  const [consumoMedio, setConsumoMedio] = useState("");
  const [resultadoLitrosViagem, setResultadoLitrosViagem] = useState(null);
  const [resultadoCustoViagem, setResultadoCustoViagem] = useState(null);

  const handleSetMode = (novoModo) => {
    setModo(novoModo);
    // Limpar os campos ao alternar entre os modos
    setKm("");
    setLitros("");
    setPrecoPorLitro("");
    setConsumoMedio("");
    // Limpar os resultados
    setResultadoConsumo(null);
    setResultadoCusto(null);
    setResultadoLitrosViagem(null);
    setResultadoCustoViagem(null);
  };

  const handleCalcular = () => {
    if (modo === "consumo") {
      const kmValue = parseFloat(km);
      const litrosValue = parseFloat(litros);
      const precoValue = parseFloat(precoPorLitro);

      if (kmValue > 0 && litrosValue > 0) {
        const consumo = kmValue / litrosValue;
        setResultadoConsumo(consumo.toFixed(2));

        if (precoValue > 0) {
          const custoPorKm = precoValue / consumo;
          setResultadoCusto(custoPorKm.toFixed(2));
        } else {
          setResultadoCusto(null);
        }
      } else {
        setResultadoConsumo("Preencha os campos corretamente!");
        setResultadoCusto(null);
      }
    } else if (modo === "viagem") {
      const kmViagem = parseFloat(km);
      const consumoMedioValue = parseFloat(consumoMedio);
      const precoCombustivel = parseFloat(precoPorLitro);

      if (kmViagem > 0 && consumoMedioValue > 0 && precoCombustivel > 0) {
        const litrosNecessarios = kmViagem / consumoMedioValue;
        const custoViagem = litrosNecessarios * precoCombustivel;

        setResultadoLitrosViagem(litrosNecessarios.toFixed(2));
        setResultadoCustoViagem(custoViagem.toFixed(2));
      } else {
        setResultadoLitrosViagem("Preencha todos os campos corretamente!");
        setResultadoCustoViagem(null);
      }
    }
  };

  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
        <h1 className="text-2xl font-bold mb-6 text-center sticky">
          Calculadora de consumo de combustível
        </h1>
      
        <div className="flex flex-col md:flex-row items-center gap-4 mb-4">
          <button
            className={`bg-gray-400 rounded-xl py-2 px-4 w-48 h-12 ${
              modo === "consumo" ? "bg-green-700 text-white" : ""
            }`}
            onClick={() => setModo("consumo")}
          >
            Consumo do Carro
          </button>

          <button
            className={`bg-gray-400 rounded-xl py-2 px-4 w-48 h-12 ${
              modo === "viagem" ? "bg-green-700 text-white" : ""
            }`}
            onClick={() => setModo("viagem")}
          >
            Custo da viagem
          </button>
        </div>

        {/* Formulário do Modo consumo*/}

        {modo === "consumo" && (
          <div className="flex flex-col mb-4 w-full md:w-auto">
            <InputField
              label="Km rodados"
              value={km}
              onChange={(e) => setKm(e.target.value)}
            />
            <InputField
              label="Litros de combustível"
              value={litros}
              onChange={(e) => setLitros(e.target.value)}
            />
            <InputField
              label="Preço da gasolina"
              value={precoPorLitro}
              onChange={(e) => setPrecoPorLitro(e.target.value)}
            />
          </div>
        )}
        {/* Formulário do Modo Viagem*/}

        {modo === "viagem" && (
          <div className="flex flex-col mb-4 w-full md:w-auto">
            <InputField
              label="Distância em km"
              value={km}
              onChange={(e) => setKm(e.target.value)}
            />
            <InputField
              label="Consumo médio do veículo:"
              value={consumoMedio}
              onChange={(e) => setConsumoMedio(e.target.value)}
            />
            <InputField
              label="Preço da gasolina"
              value={precoPorLitro}
              onChange={(e) => setPrecoPorLitro(e.target.value)}
            />
          </div>
        )}

        <button
          className="bg-blue-500 text-white hover:bg-sky-600 rounded-xl py-2  w-full max-w-xs"
          onClick={handleCalcular}
        >
          Calcular
        </button>

        {/* O resultado do Modo Consumo */}
{modo === "consumo" && resultadoConsumo && (
  <div className="mt-6 p-6 bg-white rounded-xl shadow-lg w-11/12 mx-auto max-w-sm text-center">
    <h3 className="text-xl font-semibold mb-4">Seu resultado:</h3>
    <div className="flex flex-col items-center">
      <p className="text-gray-600 mb-2">
        Consumo médio:
      </p>
      <p className="text-4xl font-bold text-green-700 mb-4">
        {resultadoConsumo} km/l
      </p>
      
      {resultadoCusto && (
        <>
          <p className="text-gray-600 mb-2">
            Custo por km:
          </p>
          <p className="text-4xl font-bold text-blue-900">
            R$ {resultadoCusto} por km
          </p>
        </>
      )}
    </div>
  </div>
)}

        {/*Resultados do modo viagem */}

        {modo === "viagem" && resultadoLitrosViagem && (
  <div className="mt-6 p-6 bg-white rounded-xl shadow-lg w-11/12 mx-auto max-w-sm text-center">
    <h3 className="text-xl font-semibold mb-4">Seu resultado:</h3>
    <div className="flex flex-col items-center">
      <p className="text-gray-600 mb-2">
        Litros necessários:
      </p>
      <p className="text-4xl font-bold text-green-700 mb-4">
        {resultadoLitrosViagem} L
      </p>
      
      {resultadoCustoViagem && (
        <>
          <p className="text-gray-600 mb-2">
            Custo total da viagem:
          </p>
          <p className="text-4xl font-bold text-indigo-700">
            R$ {resultadoCustoViagem}
          </p>
        </>
      )}
    </div>
  </div>
)}
      </div>
    </>
  );
}

export default App;
