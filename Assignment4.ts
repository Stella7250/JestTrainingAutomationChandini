function logInput(input:number|string):void {
    if (typeof input==="number"){
        console.log(`Number:${input*input}`);
    } else if (typeof input==="string"){
        console.log(`String: ${input.toUpperCase()}`);
    }
    
}