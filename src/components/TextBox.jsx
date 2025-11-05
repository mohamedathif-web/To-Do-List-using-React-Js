const TextBox = ({ setValue, value, handleAdd }) => {
  return (
      <input
        type="text"
        placeholder="Enter Tasks...."
        onChange={(e) => setValue(e.target.value)}
        value={value}
        onKeyDown={(e) => e.key === "Enter" ? handleAdd() : null}
        className="input-text"
      />
  );
};

export default TextBox;
