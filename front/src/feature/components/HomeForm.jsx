import { useState } from "react";
import { useNavigate } from "react-router-dom";
import  Sidebar  from "../components/SideBar"

const HomeForm = () => {
  const navegate = useNavigate();

  const onClickGastos = async (event) => {
    navegate("/gastos");
  };

  const onClickCategorias = async (event) => {
    navegate("/Categoria");
  };

  const onClickReportes = async (event) => {
    navegate("/Informes");
  };
  return (
    <div>
    
     <Sidebar/>
    </div>
  );
};

export default HomeForm;
