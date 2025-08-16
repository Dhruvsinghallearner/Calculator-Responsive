const ButtonContainer = ({ handleOnClick }) => {
  const allButtons = [
    "1",
    "2",
    "c",
    "3",
    "4",
    "+",
    "5",
    "6",
    "-",
    "7",
    "8",
    "*",
    "9",
    "/",
    "=",
    "0",
    "00",
    ".",
  ];

  return (
    <>
      <div className="border-0 border-gray-400 grid grid-cols-3 gap-4 place-items-center my-2 text-center py-6">
        {allButtons.map((buttons) => {
          return (
            <button
              className="border-2 border-gray-400 w-15 h-14 text-white font-semibold text-4xl cursor-pointer rounded-md hover:bg-white hover:text-black"
              onClick={() => {
                handleOnClick(buttons);
              }}
            >
              {buttons}
            </button>
          );
        })}
      </div>
    </>
  );
};

export default ButtonContainer;
