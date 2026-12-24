import Panel from "../components/Panel";
import { HOME_PANELS } from "../data/panels";
import "../styles/home.css";

export default function Home() {
  return (
    <div className="jw-panels">
      {HOME_PANELS.map((panel) => (
        <Panel key={panel.id} panel={panel} />
      ))}
    </div>
  );
}
