import React from "react";

// // Import your images from src/images
// import deImg from "../images/Dé.PNG";
// import face1 from "../images/face1.png";
// import face2 from "../images/face2.png";
// import face3 from "../images/face3.png";
// import face4 from "../images/face4.png";
// import face5 from "../images/face5.png";
// import face6 from "../images/face6.png";

// export default class JeuDe extends React.Component {
//   constructor(props) {
//     super(props);
//     this.state = { face: null, compteur: 0, fin: false };

//     // Map number to image
//     this.faceImages = {
//       1: face1,
//       2: face2,
//       3: face3,
//       4: face4,
//       5: face5,
//       6: face6
//     };

//     this.faceCible = 6; // the face to find
//   }

//   // Jouer au dé
//   jouer() {
//     const valeur = Math.floor(Math.random() * 6) + 1; //* *6=[0;6]intervall
//     console.log(valeur) //! see random in console 
//     this.setState((prevState) => ({
//       face: valeur,
//       compteur: prevState.compteur + 1,
//       fin: valeur === this.faceCible
//     }));
//   }

//   // Cette méthode retourne un string sous forme ‘images/face1.png’
//   getImage() {
//     const { face } = this.state;
//     if (!face) return "";
//     return this.faceImages[face]; // return imported image
//   }

//   // Réinitialiser le jeu
//   initialiser() {
//     this.setState({ face: null, compteur: 0, fin: false });
//   }

//   render() {
//     const styleImage = { width: "60px", height: "60px" };
//     const { face, compteur, fin } = this.state;

//     return (
//       <div>
//         <img src={deImg} alt="Dé" style={styleImage} />
//         <h1>Jeu de Dé...</h1>

//         <h2>face…… {face || "?"}</h2>
//         <img src={this.getImage()} style={styleImage} alt="Face du dé" />

//         <h2>nombre d'essais……… {compteur}</h2>

//         <button onClick={() => this.jouer()}>jouer</button>

//         {fin && <p>Bravo vous avez trouvé la face cachée.....</p>}

//         <button onClick={() => this.initialiser()}>Initialiser</button>
//       </div>
//     );
//   }
// }
export default class JeuDe extends React.Component{
    constructor(props){
        super(props);
        this.state = {face:null,compteur:0,fin:false};
    }
    jouer(){
        const valeur = Math.floor(Math.random()*6)+1;
        this.setState ({face:valeur,compteur:this.state.compteur+1,fin:false})
        if(valeur===TimeRanges.props.chercher){this.setState({fin:true})}
    }
    initialiser(){
        this.setState({face:null,compteur:0,fin:false});
    }
    render(){
        return(
            <div>
                <img src={this.state.face?`Dé/face$(this.state.face).pnj`:`Dé/face0.png`}></img>
            </div>
        )
    }
}