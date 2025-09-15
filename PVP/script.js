document.addEventListener('DOMContentLoaded', function() {
    // Pagrindiniai elementai
    const transportForm = document.getElementById('transportForm');
    const carOptions = document.getElementById('carOptions');
    const fuelConsumption = document.getElementById('fuelConsumption');
    const transportTypeRadios = document.querySelectorAll('input[name="transportType"]');
    const rezultatai = document.getElementById('results');
    
    // Kaip skaičiuojama mygtukas
    const skaiciavimoMygtukas = document.getElementById('showCalcMethod');
    if (skaiciavimoMygtukas) {
        skaiciavimoMygtukas.addEventListener('click', function() {
            // atidarom modala per bootstrap
            const modalas = new bootstrap.Modal(document.getElementById('calcMethodModal'));
            modalas.show();
        });
    }
    
    // Sugalvoti emisiju faktoriai
    // gal reiks patikslint, bet kol kas tinka
    const emisijos = {
        auto: {
            benzinas: {
                mazas: 130,    // g CO2/km
                vidutinis: 165,
                didelis: 220
            },
            dyzelis: {
                mazas: 110,
                vidutinis: 145,
                didelis: 190
            },
            dujos: {
                mazas: 115,
                vidutinis: 145, 
                didelis: 190
            },
            hibridas: {
                mazas: 80,
                vidutinis: 100,
                didelis: 125
            },
            elektra: {
                mazas: 35,     // pagal LT elektros gamybos mišinį
                vidutinis: 45,
                didelis: 60
            }
        },
        autobusas: {
            miesto: 75,      // is kazkokios studijos
            tarpmiestinis: 30
        },
        traukinys: {
            elektrinis: 25,
            dyzelinis: 55
        },
        dviratis: 0,
        pesciomis: 0
    };

    // Kuro sanaudos - gal pakoreguosiu
    const kuroSanaudos = {
        benzinas: {
            mazas: 6.2,
            vidutinis: 7.8,
            didelis: 11.0
        },
        dyzelis: {
            mazas: 4.8,
            vidutinis: 6.2,
            didelis: 8.5
        },
        dujos: {
            mazas: 8.0,
            vidutinis: 10.0,
            didelis: 13.0
        },
        hibridas: {
            mazas: 4.1,
            vidutinis: 5.0,
            didelis: 6.2
        },
        elektra: {
            mazas: 15,
            vidutinis: 18,
            didelis: 24
        }
    };

    // TODO: patikrinti ar tikslus ekvivalentai
    const ekoEkvival = {
        medisCO2PerMetus: 22,
        lemputeCO2PerVal: 0.01,
        telefonoIkrovimas: 0.006,
        kava: 0.5,
        jautiena: 27
    };

    // Keleiviu skaicius realus
    const keleiviuSk = {
        automobilis: 1.3,    // LT vidurkis
        autobusas: {
            miesto: 18,      // kažkokia info
            tarpmiestinis: 25
        },
        traukinys: {
            elektrinis: 95,
            dyzelinis: 65
        }
    };

    // kuro info
    const kuroSavybes = {
        benzinas: {
            energija: 9.1,
            co2PerLitra: 2.31
        },
        dyzelis: {
            energija: 10.0,
            co2PerLitra: 2.68
        },
        dujos: {
            energija: 7.0,
            co2PerLitra: 1.51
        }
    };
    
    // viešojo transporto duomenys
    const vtSanaudos = {
        autobusas: {
            miesto: 35,    // l/100km
            tarpmiestinis: 28
        },
        traukinys: {
            elektrinis: 22, // kWh/km
            dyzelinis: 5.5  // l/km
        }
    };

    var diagrama = null;
    let skaiciavimaiAtlikti = false; // žymė ar jau buvo skaičiuota

    function pradinėsReikšmės() {
        // reikia nustatyti pradines reiksmes
        document.getElementById('carSize').value = 'vidutinis';
        atnaujintiSąnaudų_lauką();
        
        // Pradžioj tuščia juosta
        atnaujintiProgresą(0);
        
        // console.log("Pradines reiksmes nustatytos");
    }
    
    // cia atnaujina progreso juosta
    function atnaujintiProgresą(procentas) {
        let juosta = document.querySelector('.progress-bar');
        if (!juosta) return; // jei nerado tai nieko
        
        // apribojam kad nebutu per daug
        if (procentas > 100) procentas = 100;
        if (procentas < 0) procentas = 0;
        
        juosta.style.width = procentas + '%';
    }

    // sanaudu atnaujinimas
    function atnaujintiSąnaudų_lauką() {
        const kuroTipas = document.getElementById('fuelType').value;
        const autoDyd = document.getElementById('carSize').value;
        const sanLaukas = document.getElementById('consumption');
        
        // jei elektra tai kita
        if (kuroTipas === 'elektra') {
            sanLaukas.value = kuroSanaudos.elektra[autoDyd];
            document.getElementById('consumptionUnit').textContent = 'kWh/100km';
        } else {
            sanLaukas.value = kuroSanaudos[kuroTipas][autoDyd];
            document.getElementById('consumptionUnit').textContent = 'l/100km';
        }
    }

    // Transporto tipo pasirinkimai
    transportTypeRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === 'auto') {
                carOptions.style.display = 'block';
                fuelConsumption.style.display = 'block';
                document.getElementById('passengersContainer').style.display = 'block';
            } else if (this.value === 'autobusas' || this.value === 'traukinys') {
                carOptions.style.display = 'none';
                fuelConsumption.style.display = 'none';
                document.getElementById('passengersContainer').style.display = 'none';
            } else {
                carOptions.style.display = 'none';
                fuelConsumption.style.display = 'none';
                document.getElementById('passengersContainer').style.display = 'none';
            }
            
            // Autobuso ar traukinio pasirinkimai
            if (this.value === 'autobusas') {
                document.getElementById('busTypeContainer').style.display = 'block';
                document.getElementById('trainTypeContainer').style.display = 'none';
            } else if (this.value === 'traukinys') {
                document.getElementById('busTypeContainer').style.display = 'none';
                document.getElementById('trainTypeContainer').style.display = 'block';
            } else {
                document.getElementById('busTypeContainer').style.display = 'none';
                document.getElementById('trainTypeContainer').style.display = 'none';
            }
        });
    });

    // Skaičiuoti mygtuko paspaudimas
    transportForm.addEventListener('submit', function(e) {
        e.preventDefault();
        // TODO: pakeisti veliau kad tikrintu ar ne tuscias laukas
        skaiciuotiEmisijas();
    });

    // Kai pasikeicia kuro tipas arba dydis
    document.getElementById('fuelType').addEventListener('change', atnaujintiSąnaudų_lauką);
    document.getElementById('carSize').addEventListener('change', atnaujintiSąnaudų_lauką);

    // skaiciuoja emisijas ir dar kazka
    function skaiciuotiEmisijas() {
        const atstumas = parseFloat(document.getElementById('distance').value);
        const transportoTipas = document.querySelector('input[name="transportType"]:checked').value;
        let emisija = 0;
        let energija = 0;
        let energijosVienetas = '';
        let transportoPavadinimas = '';
        let transportoEfektyvumas = '';
        let bendraEmisija = 0;

        if (transportoTipas === 'auto') {
            const kuroTipas = document.getElementById('fuelType').value;
            const autoDydis = document.getElementById('carSize').value;
            const sanaudos = parseFloat(document.getElementById('consumption').value);
            const keleiviai = parseInt(document.getElementById('passengers').value) || 1;
            
            // TODO: patikrinti formules
            bendraEmisija = emisijos.auto[kuroTipas][autoDydis] * atstumas;
            emisija = bendraEmisija / keleiviai;
            
            if (kuroTipas === 'elektra') {
                energija = (sanaudos * atstumas) / 100;
                energijosVienetas = 'kWh';
                
                const efektyvumas = sanaudos / keleiviai;
                transportoEfektyvumas = `${efektyvumas.toFixed(1)} kWh/100km keleiviui`;
            } else {
                energija = (sanaudos * atstumas) / 100;
                energijosVienetas = 'l';
                
                const efektyvumas = sanaudos / keleiviai;
                transportoEfektyvumas = `${efektyvumas.toFixed(1)} l/100km keleiviui`;
                
                // bandau tikslint emisijas realiau
                const apskaičiuotaEmisija = kuroSavybes[kuroTipas].co2PerLitra * energija * 1000 / keleiviai;
                
                // jei per daug skirtumas tai imam apskaiciuota
                if (Math.abs(apskaičiuotaEmisija - emisija) > emisija * 0.1) {
                    emisija = apskaičiuotaEmisija;
                }
            }
            
            transportoPavadinimas = `Automobilis (${gautiKuroTipoPavadinimą(kuroTipas)}, ${gautiDydžioPavadinimą(autoDydis)})`;
        } else if (transportoTipas === 'autobusas') {
            const autobusoTipas = document.getElementById('busType').value;
            emisija = emisijos.autobusas[autobusoTipas] * atstumas;
            bendraEmisija = emisija * keleiviuSk.autobusas[autobusoTipas];
            
            const autobusoSanaudos = vtSanaudos.autobusas[autobusoTipas];
            energija = (autobusoSanaudos * atstumas) / 100 / keleiviuSk.autobusas[autobusoTipas];
            energijosVienetas = 'l';
            
            transportoPavadinimas = autobusoTipas === 'miesto' ? 'Miesto autobusas' : 'Tarpmiestinis autobusas';
            transportoEfektyvumas = `${emisija.toFixed(1)} g CO₂/km keleiviui`;
        } else if (transportoTipas === 'traukinys') {
            const traukinioTipas = document.getElementById('trainType').value;
            emisija = emisijos.traukinys[traukinioTipas] * atstumas;
            bendraEmisija = emisija * keleiviuSk.traukinys[traukinioTipas];
            
            if (traukinioTipas === 'elektrinis') {
                energija = (vtSanaudos.traukinys.elektrinis * atstumas) / keleiviuSk.traukinys.elektrinis;
                energijosVienetas = 'kWh';
            } else {
                energija = (vtSanaudos.traukinys.dyzelinis * atstumas) / keleiviuSk.traukinys.dyzelinis;
                energijosVienetas = 'l';
            }
            
            transportoPavadinimas = traukinioTipas === 'elektrinis' ? 'Elektrinis traukinys' : 'Dyzelinis traukinys';
            transportoEfektyvumas = `${emisija.toFixed(1)} g CO₂/km keleiviui`;
        } else if (transportoTipas === 'dviratis') {
            emisija = 0;
            bendraEmisija = 0;
            energija = 30 * atstumas; // gal ne visai tikslu bet tinka
            energijosVienetas = 'kcal';
            transportoPavadinimas = 'Dviratis';
            transportoEfektyvumas = '0 g CO₂/km';
        } else if (transportoTipas === 'pesciomis') {
            emisija = 0;
            bendraEmisija = 0;
            energija = 70 * atstumas;
            energijosVienetas = 'kcal';
            transportoPavadinimas = 'Ėjimas pėsčiomis';
            transportoEfektyvumas = '0 g CO₂/km';
        }

        // is g i kg
        const emisijaKg = emisija / 1000;
        const bendraEmisijaKg = bendraEmisija / 1000;
        
        // palyginimas su benzinu
        // vidutinio dydzio benzininis su 1.3 keleivio
        const benzEmisija = (emisijos.auto.benzinas.vidutinis * atstumas) / keleiviuSk.automobilis / 1000;
        const ekoNauda = Math.max(0, benzEmisija - emisijaKg);
        
        // Ekologiniai ekvivalentai - juos reiktu dar patikrinti
        const medioDienos = Math.round((ekoNauda / ekoEkvival.medisCO2PerMetus) * 365);
        const lempVal = Math.round(ekoNauda / ekoEkvival.lemputeCO2PerVal);
        const telIkrov = Math.round(ekoNauda / ekoEkvival.telefonoIkrovimas);
        const kava = Math.round(ekoNauda / ekoEkvival.kava);
        const jautiena = (ekoNauda / ekoEkvival.jautiena).toFixed(2);

        // Rezultatu rodymas - update DOM
        document.getElementById('resultDistance').textContent = `${atstumas} km`;
        document.getElementById('resultTransport').textContent = transportoPavadinimas;
        document.getElementById('resultCO2').textContent = `${emisijaKg.toFixed(2)} kg`;
        
        // Bendros emisijos VT
        if (transportoTipas === 'autobusas' || transportoTipas === 'traukinys') {
            document.getElementById('totalEmissionsContainer').style.display = 'flex';
            document.getElementById('resultTotalEmissions').textContent = `${bendraEmisijaKg.toFixed(2)} kg`;
        } else {
            document.getElementById('totalEmissionsContainer').style.display = 'none';
        }
        
        document.getElementById('transportEfficiency').textContent = transportoEfektyvumas;
        
        // energijos rodymas
        if (energija > 0) {
            document.getElementById('energyContainer').style.display = 'flex';
            if (energijosVienetas === 'kcal') {
                document.getElementById('resultEnergy').textContent = `${Math.round(energija)} ${energijosVienetas}`;
            } else {
                document.getElementById('resultEnergy').textContent = `${energija.toFixed(2)} ${energijosVienetas}`;
            }
        } else {
            document.getElementById('energyContainer').style.display = 'none';
        }
        
        // ekologiniu ekvivalentu rodymas
        document.getElementById('ecoSaving').textContent = ekoNauda.toFixed(2);
        document.getElementById('treeDays').textContent = medioDienos;
        document.getElementById('lightBulbHours').textContent = lempVal;
        document.getElementById('smartphoneCharges').textContent = telIkrov;
        document.getElementById('coffeeCups').textContent = kava;
        document.getElementById('beefKg').textContent = jautiena;

        // CO2 palyginimas % - geresnis ar blogesnis uz benzina
        const proc_skirtumas = ((benzEmisija - emisijaKg) / benzEmisija * 100);
        
        // jei teigiamas tai reiskia geresnis
        if (proc_skirtumas > 0) {
            document.getElementById('co2PercentReduction').textContent = 
                `${proc_skirtumas.toFixed(0)}% mažiau CO₂`;
            document.getElementById('co2Comparison').className = 'co2-indicator mt-3 mb-4 co2-reduction';
        } else { // neigiamas blogesnis
            document.getElementById('co2PercentReduction').textContent = 
                `${Math.abs(proc_skirtumas).toFixed(0)}% daugiau CO₂`;
            document.getElementById('co2Comparison').className = 'co2-indicator mt-3 mb-4 co2-increase';
        }
        
        // atnaujinama progreso juosta
        atnaujintiProgresą(proc_skirtumas > 0 ? proc_skirtumas : 0);

        // atlikti skaiciavimai
        skaiciavimaiAtlikti = true;
        
        // rodyti rezultatus
        rezultatai.classList.remove('d-none');

        // diagrama
        atvaizduotiDiagramą(atstumas);
    }

    // diagram drawing
    function atvaizduotiDiagramą(atstumas) {
        const ctx = document.getElementById('comparisonChart').getContext('2d');
        
        // skaiciuojam emisijas visiem transporto tipam
        var benzEmisija = emisijos.auto.benzinas.vidutinis * atstumas / keleiviuSk.automobilis / 1000;
        var dyzEmisija = emisijos.auto.dyzelis.vidutinis * atstumas / keleiviuSk.automobilis / 1000;
        var hibrEmisija = emisijos.auto.hibridas.vidutinis * atstumas / keleiviuSk.automobilis / 1000;
        var elekEmisija = emisijos.auto.elektra.vidutinis * atstumas / keleiviuSk.automobilis / 1000;
        var miestoBusEmisija = emisijos.autobusas.miesto * atstumas / 1000;
        var tarpmBusEmisija = emisijos.autobusas.tarpmiestinis * atstumas / 1000;
        var elTraukEmisija = emisijos.traukinys.elektrinis * atstumas / 1000;
        var dyzTraukEmisija = emisijos.traukinys.dyzelinis * atstumas / 1000;
        var dviracioEmisija = 0; // visada 0
        var pesčiojoEmisija = 0; // visada 0

        // diagram data
        const chartData = {
            labels: [
                'Benzininis', 
                'Dyzelinis',
                'Hibridinis', 
                'Elektrinis',
                'Miesto autobusas',
                'Tarpmiestinis',
                'El. traukinys',
                'Dyzel. traukinys',
                'Dviratis',
                'Pėsčiomis'
            ],
            datasets: [{
                label: 'CO₂ emisija (kg)',
                data: [
                    benzEmisija, 
                    dyzEmisija, 
                    hibrEmisija, 
                    elekEmisija,
                    miestoBusEmisija,
                    tarpmBusEmisija,
                    elTraukEmisija,
                    dyzTraukEmisija,
                    dviracioEmisija,
                    pesčiojoEmisija
                ],
                backgroundColor: [
                    '#e53935', // raudona
                    '#d32f2f', 
                    '#7cb342', 
                    '#43a047', 
                    '#1e88e5', 
                    '#0d47a1', 
                    '#039be5', 
                    '#0277bd', 
                    '#2e7d32', 
                    '#1b5e20'  
                ]
            }]
        };

        // settings
        const options = {
            type: 'bar',
            data: chartData,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                let val = context.parsed.y;
                                let procent = 0;
                                
                                // jei 0 tai 100% maziau
                                if (val === 0) {
                                    procent = 100;
                                } else {
                                    procent = ((benzEmisija - val) / benzEmisija * 100);
                                }
                                
                                // % lyginimas
                                let procText = '';
                                if (procent > 0) {
                                    procText = `${procent.toFixed(0)}% mažiau nei benzininis`;
                                } else if (procent < 0) {
                                    procText = `${Math.abs(procent).toFixed(0)}% daugiau nei benzininis`;
                                }
                                
                                return [
                                    `${val.toFixed(2)} kg CO₂`,
                                    procText
                                ];
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'CO₂ emisija (kg)'
                        }
                    },
                    x: {
                        ticks: {
                            autoSkip: false,
                            maxRotation: 45,
                            minRotation: 45
                        }
                    }
                }
            }
        };

        // kad issitrintu sena diagrama
        if (diagrama) {
            diagrama.destroy();
        }
        diagrama = new Chart(ctx, options);
    }

    // pavercia kuro tipa i pavadinima
    function gautiKuroTipoPavadinimą(kuroTipas) {
        switch(kuroTipas) {
            case 'benzinas': return 'Benzinas';
            case 'dyzelis': return 'Dyzelinas';
            case 'dujos': return 'Dujos (LPG)';
            case 'hibridas': return 'Hibridas';
            case 'elektra': return 'Elektrinis';
            default: return kuroTipas;
        }
    }
    
    // automobilio dydis i pav
    function gautiDydžioPavadinimą(dydis) {
        switch(dydis) {
            case 'mazas': return 'Mažas';
            case 'vidutinis': return 'Vidutinis';
            case 'didelis': return 'Didelis';
            default: return dydis;
        }
    }
    
    // paleisti su pradinemis reiksmemis 
    pradinėsReikšmės();
});
// TODO: prideti nauju funkciju ateityje 