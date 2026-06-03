const CONTRACT_ADDRESS =
"0x80952c2A2432CFC2206fFCF1a140fCbE5Aa20370";
const CONTRACT_ABI = [
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "vehicleId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "string",
				"name": "description",
				"type": "string"
			}
		],
		"name": "AccidentAdded",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_vehicleId",
				"type": "uint256"
			},
			{
				"internalType": "string",
				"name": "_description",
				"type": "string"
			}
		],
		"name": "addAccident",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_vehicleId",
				"type": "uint256"
			},
			{
				"internalType": "string",
				"name": "_description",
				"type": "string"
			}
		],
		"name": "addMaintenance",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "vehicleId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "string",
				"name": "description",
				"type": "string"
			}
		],
		"name": "MaintenanceAdded",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "vehicleId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "address",
				"name": "oldOwner",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "address",
				"name": "newOwner",
				"type": "address"
			}
		],
		"name": "OwnershipTransferred",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "_plate",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "_brand",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "_model",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "_chassisNo",
				"type": "string"
			}
		],
		"name": "registerVehicle",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_vehicleId",
				"type": "uint256"
			},
			{
				"internalType": "address",
				"name": "_newOwner",
				"type": "address"
			}
		],
		"name": "transferOwnership",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "vehicleId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "string",
				"name": "plate",
				"type": "string"
			},
			{
				"indexed": false,
				"internalType": "address",
				"name": "owner",
				"type": "address"
			}
		],
		"name": "VehicleRegistered",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "accidentHistory",
		"outputs": [
			{
				"internalType": "string",
				"name": "description",
				"type": "string"
			},
			{
				"internalType": "uint256",
				"name": "timestamp",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_vehicleId",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "_index",
				"type": "uint256"
			}
		],
		"name": "getAccident",
		"outputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			},
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_vehicleId",
				"type": "uint256"
			}
		],
		"name": "getAccidentCount",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_vehicleId",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "_index",
				"type": "uint256"
			}
		],
		"name": "getMaintenance",
		"outputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			},
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_vehicleId",
				"type": "uint256"
			}
		],
		"name": "getMaintenanceCount",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "maintenanceHistory",
		"outputs": [
			{
				"internalType": "string",
				"name": "description",
				"type": "string"
			},
			{
				"internalType": "uint256",
				"name": "timestamp",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "vehicleCount",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "vehicles",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "id",
				"type": "uint256"
			},
			{
				"internalType": "string",
				"name": "plate",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "brand",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "model",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "chassisNo",
				"type": "string"
			},
			{
				"internalType": "address",
				"name": "owner",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "createdAt",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
]
let provider;
let signer;
let contract;
let currentAccount = null;

const connectBtn =
document.getElementById("connectBtn");

const registerBtn =
document.getElementById("registerBtn");

const maintenanceBtn =
document.getElementById("maintenanceBtn");

const accidentBtn =
document.getElementById("accidentBtn");

const transferBtn =
document.getElementById("transferBtn");

connectBtn.addEventListener(
"click",
connectWallet
);

registerBtn.addEventListener(
"click",
registerVehicle
);

maintenanceBtn.addEventListener(
"click",
addMaintenance
);

accidentBtn.addEventListener(
"click",
addAccident
);

transferBtn.addEventListener(
"click",
transferOwnership
);

async function connectWallet(){

    try{

        if(!window.ethereum){

            showToast(
            "MetaMask not found"
            );

            return;
        }

        const accounts =
        await window.ethereum.request({
            method:
            "eth_requestAccounts"
        });

        currentAccount =
        accounts[0];

        provider =
        new ethers.BrowserProvider(
        window.ethereum
        );

        signer =
        await provider.getSigner();

        contract =
        new ethers.Contract(
            CONTRACT_ADDRESS,
            CONTRACT_ABI,
            signer
        );

        connectBtn.innerText =
        currentAccount.slice(0,6)
        + "..."
        +
        currentAccount.slice(-4);

        showToast(
        "Wallet Connected"
        );

        loadVehicles();

        registerEvents();

    }
    catch(err){

        console.error(err);

        showToast(
        "Connection Failed"
        );
    }
}

async function registerVehicle(){

    try{

        const plate =
        document.getElementById(
        "plate"
        ).value;

        const brand =
        document.getElementById(
        "brand"
        ).value;

        const model =
        document.getElementById(
        "model"
        ).value;

        const chassis =
        document.getElementById(
        "chassis"
        ).value;

        const tx =
        await contract.registerVehicle(
            plate,
            brand,
            model,
            chassis
        );

        showToast(
        "Registering..."
        );

        await tx.wait();

        showToast(
        "Vehicle Added"
        );

        loadVehicles();

    }
    catch(err){

        console.error(err);

        showToast(
        "Registration Failed"
        );
    }
}

async function addMaintenance(){

    try{

        const id =
        document.getElementById(
        "maintenanceVehicleId"
        ).value;

        const desc =
        document.getElementById(
        "maintenanceDescription"
        ).value;

        const tx =
        await contract.addMaintenance(
            id,
            desc
        );

        await tx.wait();

        showToast(
        "Maintenance Added"
        );

        addTimeline(
        "🔧 " + desc
        );

    }
    catch(err){

        console.error(err);

    }
}

async function addAccident(){

    try{

        const id =
        document.getElementById(
        "accidentVehicleId"
        ).value;

        const desc =
        document.getElementById(
        "accidentDescription"
        ).value;

        const tx =
        await contract.addAccident(
            id,
            desc
        );

        await tx.wait();

        showToast(
        "Accident Added"
        );

        addTimeline(
        "🚨 " + desc
        );

    }
    catch(err){

        console.error(err);

    }
}

async function transferOwnership(){

    try{

        const id =
        document.getElementById(
        "transferVehicleId"
        ).value;

        const newOwner =
        document.getElementById(
        "newOwner"
        ).value;

        const tx =
        await contract.transferOwnership(
            id,
            newOwner
        );

        await tx.wait();

        showToast(
        "Ownership Transferred"
        );

        addTimeline(
        "👤 Ownership Transfer"
        );

        loadVehicles();

    }
    catch(err){

        console.error(err);

    }
}

async function loadVehicles(){

    try{

        const container =
        document.getElementById(
        "vehicleContainer"
        );

        container.innerHTML = "";

        const count =
        Number(
        await contract.vehicleCount()
        );

        document.getElementById(
        "vehicleCount"
        ).innerText = count;

        for(
            let i=1;
            i<=count;
            i++
        ){

            const vehicle =
            await contract.vehicles(i);

            const maintenance =
            await contract.getMaintenanceCount(i);

            const accidents =
            await contract.getAccidentCount(i);

            const card =
            document.createElement(
            "div"
            );

            card.className =
            "vehicle-card";

            card.innerHTML = `
            <h3>
            ${vehicle.brand}
            ${vehicle.model}
            </h3>

            <p>
            Plate:
            ${vehicle.plate}
            </p>

            <p>
            Owner:
            ${vehicle.owner.slice(0,8)}
            ...
            </p>

            <p>
            Maintenance:
            ${maintenance}
            </p>

            <p>
            Accidents:
            ${accidents}
            </p>
            `;

            container.appendChild(
            card
            );
        }
    }
    catch(err){

        console.error(err);
    }
}

function addTimeline(text){

    const timeline =
    document.getElementById(
    "timeline"
    );

    const item =
    document.createElement(
    "div"
    );

    item.className =
    "timeline-item";

    item.innerHTML = text;

    timeline.prepend(item);
}

function showToast(message){

    const toast =
    document.getElementById(
    "toast"
    );

    toast.innerText =
    message;

    toast.classList.add(
    "show"
    );

    setTimeout(()=>{

        toast.classList.remove(
        "show"
        );

    },3000);
}

function registerEvents(){

    contract.on(
    "VehicleRegistered",
    (id,plate)=>{

        addTimeline(
        "🚗 Vehicle Registered: "
        + plate
        );

        loadVehicles();
    });

    contract.on(
    "MaintenanceAdded",
    (id,desc)=>{

        addTimeline(
        "🔧 " + desc
        );
    });

    contract.on(
    "AccidentAdded",
    (id,desc)=>{

        addTimeline(
        "🚨 " + desc
        );
    });

    contract.on(
    "OwnershipTransferred",
    ()=>{

        addTimeline(
        "👤 Ownership Changed"
        );
    });
}

document.addEventListener(
"mousemove",
(e)=>{

    const spotlight =
    document.querySelector(
    ".spotlight"
    );

    spotlight.style.left =
    e.clientX + "px";

    spotlight.style.top =
    e.clientY + "px";
});