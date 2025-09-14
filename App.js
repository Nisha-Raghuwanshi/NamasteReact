    // const heading = React.createElement("h1",{id:"heading"}, "Hello from react!");
   



    const heading = React.createElement("div", {id:"parent"}, 
        React.createElement("div",{id:"child"},
            [
            React.createElement("h1", {id:"tag"}, "I'm an h1 tag"),
           React.createElement("h2", {id:"tag2"}, "I'm an h2 tag")

            ]
        )
    );



     const root = ReactDOM.createRoot(document.getElementById("root"));
    root.render(heading);