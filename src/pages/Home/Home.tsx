import { useState } from "react";
import Header from "../../components/Header/Header";
import Modal from "../../components/Modal/Modal";

function Home() {
  const [openModal, setOpenModal] = useState(false);
  return (
    <>
      <Header displayMobileSearch={() => setOpenModal(!openModal)} />
      <div className="">
        <Modal isOpen={openModal} onClose={() => setOpenModal(!openModal)}>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas
            fugit tempora ducimus aut impedit ut dolores itaque, ipsa quae
            explicabo culpa, nulla, animi aspernatur at velit. Recusandae vero
            officiis temporibus.
          </p>
        </Modal>
      </div>
    </>
  );
}

export default Home;
