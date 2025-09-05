import mongoose from "mongoose";

const movieSchema= new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    ratings: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },
    money: {
        type: mongoose.Decimal128,
        required: true,
        validate: v => v >= 10
    },
    genre: {
        type: Array,
    },
    isActive: {type: Boolean},
    comments: [ {value: {type: String}, published: {type: Date, default: Date.now}}]
})

const MovieModel = mongoose.model("Movie", movieSchema)

const insertManyDoc = async(id) => {
    try {
        // const m1 = new MovieModel({
        //     name: "EL Camino",
        //     ratings: 4,
        //     money: 100000,
        //     genre: ["action", "drama"],
        //     isActive: true,
        //     comments: [{value: "Perfect payoff for jesse character"}] 
        // })
        // const m2 = new MovieModel({
        //     name: "john wick",
        //     ratings: 5,
        //     money: 1500000,
        //     genre: ["action", "advanture"],
        //     isActive: true,
        //     comments: [{value: "john is back"}] 
        // })
        // const m3 = new MovieModel({
        //     name: "mathu vadalara 2",
        //     ratings: 3.5,
        //     money: 10000,
        //     genre: ["action", "drama", "suspense"],
        //     isActive: true,
        //     comments: [{value: "yasudas character generate fun entair movie"}] 
        // })
        // const result = await m1.save()
        // console.log(result)
        // const result = await MovieModel.insertMany([m1, m2,m3])
        // console.log(result)
        // const result = await MovieModel.find()
        // result.forEach((movie) => {
            //     console.log(movie.name)
            // })
            
        // const result = await MovieModel.findById('68ba9a41c71f7c8924eac93f')
        // const result = await MovieModel.find({name: "john wick"})

        //update

        const result = await MovieModel.updateOne({_id: id},{name: "el camino"})
        console.clear()
        console.log(result)
    } catch (error) {
        console.log(error)
    }
}

export  {insertManyDoc}