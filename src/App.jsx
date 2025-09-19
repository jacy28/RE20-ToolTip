import withTooltip from "./hoc/withTooltip";

const Button = ({ children, className }) => (
  <button className={`px-4 py-2 rounded text-white ${className}`}>{children}</button>
);

const TooltipButtonTop = withTooltip(Button, "Tooltip on Top", "top");
const TooltipButtonRight = withTooltip(Button, "Tooltip on Right", "right");

function App() {
  return (
    <div className="flex items-center justify-center h-screen space-x-8">
      <TooltipButtonTop className="bg-purple-500 hover:bg-purple-600">
        Hover Me (Top)
      </TooltipButtonTop>

      <TooltipButtonRight className="bg-green-500 hover:bg-green-600">
        Hover Me (Right)
      </TooltipButtonRight>
    </div>
  );
}

export default App;
