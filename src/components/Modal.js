import { useState } from "react";

const Modal = () => {
  const [isOpened, setIsOpened] = useState(false);

  const handleOpenModal = () => {
    setIsOpened(!isOpened);
  };
  const handleCloseModal = () => {
    setIsOpened(false);
  };
  return (
    <>
      <div className=" flex justify-center items-center h-screen">
        <button
          className="px-3 py-2 text-white rounded-md bg-black hover:bg-green-500"
          onClick={handleOpenModal}
        >
          OpenModal
        </button>
        {isOpened && (
          <div className=" fixed inset-0 z-50  flex justify-center items-center ">
            <div className="absolute inset-0 bg-black opacity-50"></div>
            <div className="relative bg-white w-[500px] p-20">
              <p className="p-0">Heyy!!</p>
              <p>Modal is Opened.....</p>
              <button
                className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 "
                onClick={handleCloseModal}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};
export default Modal;
