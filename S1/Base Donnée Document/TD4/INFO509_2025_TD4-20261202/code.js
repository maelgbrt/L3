db.orders.aggregate([
    {$group:
        {
            _id : "$OrderID",
            ProductID :{$push : "$ProductID"}    
        }
    }
])


// Question 2 : 
db.orders.aggregate([
    {
        $match : {
                ShipCountry : 'France'
        }
    },
    {
        
        $group:{
            _id : "$CustomerID",
            NbCommande : {$sum : 1}
        }
    }
])






// Question 2 : 
db.orders.aggregate([
    {
        $match : {
                ShipCountry : 'France'
        }
    },
    {
        
        $group:{
            _id : "$CustomerID",
            NbCommande : {$sum : 1}
        }
    }
])





















// Question 3

db.orders.aggregate([
    {
        $match : {
                ShipCountry : 'France'
        }
    },
    {
        
        $group:{
            _id : "$CustomerID",
            NbCommande : {$sum : 1}
        }
    },
    {
        $sort : {
            NbCommande : -1
        }
    }
])


db.orders.aggregate([

    {$group : 
        {
            _id : "$ShipCountry",
            NbCommande : {$sum : 1}
        }
    },
    {
        $group: {
            _id : "$OrderID",

        }

    },
    {
        $sort : {
            NbCommande : -1
        }
    }
])
