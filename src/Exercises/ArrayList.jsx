import '../App.css';

function ArrayList() {

    const myArray = [1, 2, 3, 4, 5];
    const fruits = ["Kiwi", "Apple", "Guava"];
    const users = [
        { id: 1, username: "krithi", skills: ["React, HTML, PHP"] },
        { id: 2, username: "Prabhu", skills: ["Makerting, Leadership, Sales"] },
        { id: 3, username: "Raj", skills: ["React, HTML, CSS"] },
        { id: 4, username: "Kannan", skills: ["Banking, jewels"] },
        { id: 5, username: "Alamelu", skills: ["Cooking, CareTaking"] },
    ];

    return (
        <>
            <div className="container array-list">
                <ul>
                    {myArray.map((item) => <li>{item}</li>)}
                </ul>
                <ul type="square">
                    {fruits.map((fruit, index) => <li key={index}>{fruit}</li>)}
                </ul>
                <ul>
                    {users.flatMap((user) =>
                        user.skills.map((skill) =>
                            <li>{skill}</li>))}
                </ul>
            </div>
        </>
    );
}

export default ArrayList;