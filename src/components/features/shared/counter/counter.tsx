'use client';

import useCounter from "@/components/features/shared/store/use-counter";
import {Button} from "@/components/ui/button";

export default function Counter(){
    const {count, increment, decrement, reset} = useCounter();


    return(
        <div>
            <Button onClick={increment}>one up</Button>
            <h1>{count}</h1>
            <Button onClick={decrement}>one down</Button>
            <Button onClick={reset}>reset</Button>
        </div>
    )
}