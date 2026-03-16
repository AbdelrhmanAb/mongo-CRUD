const { ObjectId, MongoClient } = require("mongodb")


const url = "mongodb+srv://bwsbssnnbdddn_db_user:oOGBRW5UqeBZ2Rz9@cluster0.w8efoin.mongodb.net/"


const client = new MongoClient(url)

const dbName = "test"

const handleUsers = async () => {

    try {
        await client.connect()
        console.log("server connect");

        const db = client.db(dbName)
        const users = db.collection("users")

        //    addUser(users)
        // addManyUsers(users)
        // findUser(users , "69b7c7019554121647e9f849")
        // countUsers(users)
        // limitUsers(users)

        // updateUser(users, "69b7c7019554121647e9f849")
        // updateMany(users)
        // delUser(users , "69b7c7019554121647e9f849")
        // deleteManyUsers(users)

    } catch (err) {
        console.log(err);

    }



}

handleUsers()


/// -------------- ADD ONE USER---------->>

const addUser = async (users) => {
    const result = await users.insertOne({
        name: "abdu",
        age: 18,
        city: "Cairo",
        email: "abdo1@gmail.com"
    })
    console.log("Inserted document Id :", result.insertedId)


}

/// -------------- ADD MANY USER---------->>

const userList = [
    { name: "user1", age: 29, city: "Cairo", email: "user1@gmail.com" },
    { name: "user2", age: 29, city: "Cairo", email: "user2@gmail.com" },
    { name: "user3", age: 29, city: "Cairo", email: "user3@gmail.com" },
    { name: "user4", age: 29, city: "Cairo", email: "user4@gmail.com" },
    { name: "user5", age: 29, city: "Cairo", email: "user5@gmail.com" },
    { name: "user6", age: 29, city: "Cairo", email: "user6@gmail.com" },
    { name: "user7", age: 29, city: "Cairo", email: "user7@gmail.com" },
    { name: "user8", age: 29, city: "Cairo", email: "user8@gmail.com" },
    { name: "user9", age: 29, city: "Cairo", email: "user9@gmail.com" },
    { name: "user10", age: 29, city: "Cairo", email: "user10@gmail.com" }
]

const addManyUsers = async (users) => {
    const result = await users.insertMany(userList)
    console.log("Inserted document Id :", result.insertedCount)


}

/// -------------- FIND ONE USER---------->>


const findUser = async (users, id) => {
    const user = await users.findOne({ _id: new ObjectId(id) })
    const msg = user ? ("found user", user) : "user not found"

    console.log(msg);


}


/// -------------- FIND MANY USERS---------->>

const countUsers = async (users) => {

    const count = await users.countDocuments({ age: 29 });
    console.log("users with the same age :", count)


}

/// -------- FIND LIMIT -------->>

const limitUsers = async (users) => {
    const data = await users.find({ age: 29 }, { projection: { _id: 0 } }).limit(3).toArray()

    console.log(data);


}


/// --------------------- UPDATE USER -------->>


const updateUser = async (users, id) => {

    const result = await users.updateOne(
        { _id: new ObjectId(id) },
        {
            $set: { name: "aser" },
            $inc: { age: 100 }
        }

    )

    console.log("Modified :", result.modifiedCount)

}


/// --------------------- UPDATE MANY USERS -------->>


const updateMany = async (users) => {
    const result = await users.updateMany(
        { age: 29 },
        { $inc: { age: 200 } }
    )

    console.log("Modified Docs : ", result.modifiedCount)

}



/// ------------------ DELETE ONE USER =========>>

const delUser = async (users, id) => {

    const result = await users.deleteOne(
        { _id: new ObjectId(id) }
    )

    console.log("deleted Docs :", result.deletedCount)

}



// ---------------------------------------------------------

const deleteManyUsers = async (users) => {
    const result = await users.deleteMany({
        age: 18
    })

    console.log("Deleted Docs :", result.deletedCount)
}
