import { createContext, useContext, useEffect, useReducer } from "react";
import type { ReactNode } from "react";
import { Participante } from "../models/Participante";
import { participantesReducer } from "../reducers/participantesReducer";
import type { Action, } from "../reducers/participantesReducer";

interface ContextType {
  participantes: Participante[];
  editando: Participante | null;
  dispatch: React.Dispatch<Action>;
  agregar: (p: Participante) => void;
  eliminar: (id: number) => void;
  editar: (p: Participante) => void;
  resetear: () => void;
}

const ParticipantesContext = createContext<ContextType | undefined>(undefined);

export const ParticipantesProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(participantesReducer, {
    participantes: [],
    editando: null,
  });

  // GET
  useEffect(() => {
    fetch("http://localhost:8000/participantes")
      .then((res) => res.json())
      .then((data) => dispatch({ type: "SET", payload: data }))
      .catch(console.error);
  }, []);

  // AGREGAR
  const agregar = (p: Participante) => {
    fetch("http://localhost:8000/participantes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(p),
    })
      .then((res) => res.json())
      .then((nuevo) => dispatch({ type: "AGREGAR", payload: nuevo }));
  };

  // ELIMINAR
  const eliminar = (id: number) => {
    fetch(`http://localhost:8000/participantes/${id}`, {
      method: "DELETE",
    }).then(() => dispatch({ type: "ELIMINAR", payload: id }));
  };

  // EDITAR (BACKEND)
  const editar = (p: Participante) => {
    fetch(`http://localhost:8000/participantes/${p.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(p),
    })
      .then((res) => res.json())
      .then((actualizado) =>
        dispatch({ type: "EDITAR", payload: actualizado })
      );
  };

  const resetear = () => {
    dispatch({ type: "RESET", payload: [] });
  };

  return (
    <ParticipantesContext.Provider
      value={{
        participantes: state.participantes,
        editando: state.editando,
        dispatch,
        agregar,
        eliminar,
        editar,
        resetear,
      }}
    >
      {children}
    </ParticipantesContext.Provider>
  );
};

export const useParticipantes = () => {
  const context = useContext(ParticipantesContext);
  if (!context) throw new Error("Error de contexto");
  return context;
};