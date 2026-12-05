import { redirect } from "next/navigation";

// A página inicial é a de Sugestões: é a entrega da semana (pautas já roteirizadas).
export default function Home() {
  redirect("/sugestoes");
}
