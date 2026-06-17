import { useNavigate } from "react-router-dom";
import { Participante } from "../models/Participante";
import { useParticipantes } from "../context/ParticipantesContext";

type Props = {
  participante: Participante;
};

export default function ParticipanteCard({
  participante,
}: Props) {
  const { eliminar } = useParticipantes();
  const navigate = useNavigate();

  return (
    <div className="border p-4 rounded">

      <h3 className="text-lg font-bold">
        {participante.nombre}
      </h3>

      <p>{participante.email}</p>
      <p>País: {participante.pais}</p>
      <p>Modalidad: {participante.modalidad}</p>

      <p className="text-sm mt-2">
        Tecnologías: {participante.tecnologias.join(", ")}
      </p>

      <div className="mt-2">
        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
          {participante.nivel}
        </span>
      </div>

      <div className="flex gap-2 mt-4">

        <button
          onClick={() =>
            navigate(`/editar/${participante.id}`)
          }
          className="bg-yellow-500 text-white px-2 py-1"
        >
          Editar
        </button>

        <button
          onClick={() => eliminar(participante.id)}
          className="bg-red-500 text-white px-2 py-1"
        >
          Eliminar
        </button>

      </div>

    </div>
  );
}