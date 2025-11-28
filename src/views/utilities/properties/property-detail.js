import { useParams } from "react-router-dom";

export default function PropertyDetails() {
  const { id } = useParams();

  return <div>Property Details Page for {id}</div>;
}
