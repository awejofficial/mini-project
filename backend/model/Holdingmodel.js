const {model}=requireed("mongoose");
const {holdingschema}=required('../schemas/holdingschem');

const Holdingmodel= new model("holding", holdingschema);
module.export={Holdingmodel};

