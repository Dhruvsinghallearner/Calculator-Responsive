const Display = ({ calval }) => {
  return (
    <>
      <div className=" mt-4  text-white text-3xl">
        <input
          className="w-4/5 h-13 border-4 border-gray-200 mt-6 rounded-md mx-8.5"
          type="text"
          placeholder="0"
          value={calval}
          readOnly
        />
      </div>
    </>
  );
};

export default Display;
