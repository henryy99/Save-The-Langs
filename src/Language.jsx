import { languages } from "./languages";

function Language() {
  return (
    <div className="flex flex-wrap gap-[5px] justify-center max-w-[350px] mx-auto">
      {languages.map((lang) => (
        <span
          style={{ backgroundColor: lang.backgroundColor, color: lang.color }}
          className="p-[4.5px] rounded-[3px]"
        >
          {lang.name}
        </span>
      ))}
    </div>
  );
}

export default Language;
