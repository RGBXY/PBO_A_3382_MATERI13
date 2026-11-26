const pembersih = {
    bersihkan() {
        console.log(this.nama + " membersihkan ruangan.");
    }
};

const pengantar = {
    antarPaket() {
        console.log(this.nama + " mengantar paket.");
    }
};

const penjaga = {
    patroli() {
        console.log(this.nama + " berpatroli di area.");
    }
};

function applyCapabilities(Kelas, ...kemampuan) {
    kemampuan.forEach(kemampuan => {
        Object.assign(Kelas.prototype, kemampuan);
    });
}

class RobotRumah {
    constructor(nama) {
        this.nama = nama;
    }
}

class RobotKurir {
    constructor(nama) {
        this.nama = nama;
    }
}

applyCapabilities(RobotRumah, pembersih, penjaga);
applyCapabilities(RobotKurir, pengantar);

const robotRumah_3382 = new RobotRumah("RobotRumah_3382");
const robotKurir_3382 = new RobotKurir("RobotKurir_3382");

robotRumah_3382.bersihkan();
robotRumah_3382.patroli();

robotKurir_3382.antarPaket();

console.log("RobotKurir_3382 bisa membersihkan? " +
    (typeof robotKurir_3382.bersihkan === "function"));

console.log("RobotRumah_3382 bisa mengantar paket? " +
    (typeof robotRumah_3382.antarPaket === "function"));