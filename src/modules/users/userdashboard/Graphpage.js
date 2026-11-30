import React, { useEffect } from 'react'
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend
} from 'recharts';
import axios from 'axios';
import { useState } from 'react';





function Graphpage() {
    const [cards,updatecard]=useState([]);
    const [mycat,updatecat]=useState([]);
    const [xyz,abc]=useState([]);
    const myapidata = ()=>{
        axios.get("https://dummyjson.com/products?limit=150").then((r)=>{
            console.log(r);
            updatecard(r.data.products);
            abc(r.data.products);

        const myc = r.data.products.map((c)=>{
            return c.category
        });

        const que = [...new Set(myc)];
        updatecat(que);

        })
    };
    useEffect(()=>{
        myapidata();
    },[])

    const myopt = (a)=>{
        console.log(a.target.value);
        const filterdata = xyz.filter((d)=>{
            return d.category===a.target.value;
        });
        updatecard(filterdata);
    }


    return (
        <div className='container-fluid'>
            <div className='row'>
                <div className='col-md-3'>
                    <select className='form-select' onChange={myopt}>
                        {mycat.map((p)=>{
                            return(
                                <option>{p}</option>
                            )
                        })}
                        
                    </select>
                </div>
                <div className='col-12 g-0'>
                    <BarChart
                        style={{ width: '100%', maxWidth: '100%', maxHeight: '70vh', aspectRatio: 1.618 }}
                        responsive
                        data={cards}>
                        {/* <CartesianGrid /> */}
                        <XAxis dataKey="brand"/>
                        <YAxis width="auto"/>
                        <Tooltip/>
                        <Legend />
                        <Bar dataKey="price" barSize={20} fill="red"/>
                        <Bar dataKey="stock" barSize={20} fill="green"/>
                    </BarChart>
                </div>
            </div>
        </div>
    )
}

export default Graphpage