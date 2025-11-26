import React, {useState} from "react";
import './Calculadora.css'
import Container from '@mui/material/Container';
import { Box } from "@mui/material";

export default function Calculadora() {
    const[num, setNum] = useState(0);
    const[oldnum, setOldNum] = useState(0);
    const[operator, setOperator] = useState();

    function inputNum(e) {
        var input=e.target.value
        if(num===0){
            setNum(input);
        }else{
            setNum(num+input)
        }
    }
    function clear(e){
        setNum(0)
    }
    function operacoes(e){
        var operatorInput = e.target.value;
        setOperator(operatorInput);
        setOldNum(num);
        setNum(0);
    }

    function calcular(){
        if(operator==="/"){
            setNum(oldnum / num);
        }else if(operator === "X"){
            setNum(oldnum * num);
        } else if(operator === "-"){
            setNum(oldnum - num);
        }else if(operator === "+"){
            setNum(parseFloat(oldnum) + parseFloat(num));
        }
        console.log("calculado");
        console.log(oldnum);
        console.log(num);
        console.log(operator);
    }
    function virgula(){
        console.log(",")
    }
    return(
        <div>
            <Box m={5}/> 
        <Container maxWidth="xs"> 
        <div className="fundo">
            <Box m={10}/>
            <h1 className="visor">{num}</h1>
            <button className="btnAC" onClick={clear}>AC</button>
            <button className="btnC">C</button>
            <button className="btnporc">%</button>
            <button className="btnoperacoes" onClick={operacoes} value="+">+</button>
            <button className="btnnumber" onClick={inputNum} value={7}>7</button>
            <button className="btnnumber" onClick={inputNum} value={8}>8</button>
            <button className="btnnumber" onClick={inputNum} value={9}>9</button>
            <button className="btnoperacoes" onClick={operacoes} value="-">-</button>
            <button className="btnnumber" onClick={inputNum} value={4}>4</button>
            <button className="btnnumber" onClick={inputNum} value={5}>5</button>
            <button className="btnnumber" onClick={inputNum} value={6}>6</button>
            <button className="btnoperacoes" onClick={operacoes} value="X">X</button>
            <button className="btnnumber" onClick={inputNum} value={1}>1</button>
            <button className="btnnumber" onClick={inputNum} value={2}>2</button>
            <button className="btnnumber" onClick={inputNum} value={3}>3</button>
            <button className="btnoperacoes" onClick={operacoes} value="/">/</button>
            <button className="btnnumber" onClick={inputNum} value={0}>0</button>
            <button className="btnvir" onClick={inputNum} value={","}>,</button>
            <button className="btnigual" onClick={calcular}>=</button>
        </div>
    </Container>
    </div>
    )
}
