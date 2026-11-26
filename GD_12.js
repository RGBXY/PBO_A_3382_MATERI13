class Kendaraan {
    constructor(nama) {
        this.nama = nama;
    }

    info() {
        console.log("Kendaraan: " + this.nama);
    }
}

class KendaraanBensin extends Kendaraan {
    isiBensin(liter) {
        throw new Error("Method isiBensin() harus diimplementasikan.");
    }
}

class KendaraanListrik extends Kendaraan {
    isiDaya(kwh) {
        throw new Error("Method isiDaya() harus diimplementasikan.");
    }
}

class MobilBensin extends KendaraanBensin {
    isiBensin(liter) {
        console.log(this.nama + " mengisi bensin " + liter + " liter.");
    }
}

class MobilListrik extends KendaraanListrik {
    isiDaya(kwh) {
        console.log(this.nama + " mengisi daya " + kwh + " kwh.");
    }
}

class MotorBensin extends KendaraanBensin {
    isiBensin(liter) {
        console.log(this.nama + " mengisi bensin " + liter + " liter.");
    }
}

function isiSemuaBensin(daftar) {
    daftar.forEach(kendaraan => kendaraan.isiBensin(20));
}

function isiSemuaDaya(daftar) {
    daftar.forEach(kendaraan => kendaraan.isiDaya(40));
}

const avanza_3382 = new MobilBensin("Avanza_3382");
const ioniq_3382 = new MobilListrik("Ioniq_3382");
const beat_3382 = new MotorBensin("Beat_3382");

avanza_3382.info();
ioniq_3382.info();
beat_3382.info();

isiSemuaBensin([avanza_3382, beat_3382]);
isiSemuaDaya([ioniq_3382]);