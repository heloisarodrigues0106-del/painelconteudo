import { redirect } from "next/navigation";

// A página inicial é a de Métricas: é o que se olha primeiro na semana.
export default function Home() {
  redirect("/metricas");
}
