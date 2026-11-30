document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menu-toggle');
  const navMobile = document.getElementById('nav-mobile');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  if (menuToggle && navMobile) {
    menuToggle.addEventListener('click', () => {
      const open = navMobile.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });

    navMobile.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        navMobile.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === target);
            });
          }
        });
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  const STEPS = [
    {
      summary:
        'Recepción trazable de tarimas industriales sin tratamiento químico tóxico, vigas recuperadas y podas urbanas, sometidas a inspección metálica y clasificación estructural antes de su dimensionado.',
      input: 'Tarimas tipo HT, madera de demolición seca y podas municipales registradas por lote.',
      control: 'Detección de metales, extracción de clavos, medición de humedad (10–14 %) y optimización de corte por software.',
      output: '91 % de aprovechamiento útil; herrajes ferrosos a reciclaje y viruta limpia a composta.'
    },
    {
      summary:
        'Fabricación basada en módulos repetibles, tolerancias estandarizadas y tornillería métrica ISO, eliminando adhesivos estructurales irreversibles que impiden desensamblar piezas dañadas.',
      input: 'Tablones clasificados por densidad, insertos roscados, tornillería métrica y selladores base agua.',
      control: 'Plantillas de perforación calibradas y asignación de código único de lote grabado en cada mueble.',
      output: 'Desarmado completo en menos de 15 minutos con herramienta manual estándar.'
    },
    {
      summary:
        'Comercialización concentrada en un radio urbano cercano para reducir huella de transporte, sustituyendo embalajes desechables por mantas reutilizables de algodón.',
      input: 'Pedidos verificados de vivienda y escuelas en zona urbana y colonias colindantes.',
      control: 'Consolidación de rutas locales, entrega sin cartón ni película plástica mediante triciclo eléctrico de carga.',
      output: 'Cero residuos de empaque entregados al cliente final y reducción de emisiones por flete.'
    },
    {
      summary:
        'Seguimiento postventa orientado a prolongar el ciclo de vida útil mediante venta de refacciones sueltas, mantenimiento periódico y recompra de mobiliario en desuso.',
      input: 'Piezas fatigadas por uso prolongado o mobiliario devuelto por cambio de necesidades del usuario.',
      control: 'Consulta del código de lote para fabricar reemplazo exacto; reincorporación de madera retirada a piezas menores o composta.',
      output: 'Vida útil mínima superior a 15 años con 0 kg enviados a relleno sanitario.'
    }
  ];

  const stepTabs = document.querySelectorAll('[data-step]');
  const stepSummary = document.getElementById('step-summary');
  const stepIn = document.getElementById('step-in');
  const stepControl = document.getElementById('step-control');
  const stepOut = document.getElementById('step-out');

  stepTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = Number(tab.getAttribute('data-step'));
      const data = STEPS[idx];
      if (!data) return;

      stepTabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      stepSummary.textContent = data.summary;
      stepIn.textContent = data.input;
      stepControl.textContent = data.control;
      stepOut.textContent = data.output;
    });
  });

  const PRODUCTS = {
    comedor: {
      robleInitial: 4800,
      robleMaintCost: 400,
      robleMaintKg: 4,
      comInitial: 3200,
      comLifespan: 3,
      comWeightKg: 45
    },
    escritorio: {
      robleInitial: 3100,
      robleMaintCost: 260,
      robleMaintKg: 2.5,
      comInitial: 2100,
      comLifespan: 3,
      comWeightKg: 28
    },
    estanteria: {
      robleInitial: 2600,
      robleMaintCost: 220,
      robleMaintKg: 2,
      comInitial: 1750,
      comLifespan: 3,
      comWeightKg: 24
    }
  };

  const productSelect = document.getElementById('product-select');
  const yearsRange = document.getElementById('years-range');
  const yearsOutput = document.getElementById('years-output');

  const robleBuysEl = document.getElementById('roble-buys');
  const robleCostEl = document.getElementById('roble-cost');
  const robleCostBar = document.getElementById('roble-cost-bar');
  const robleWasteEl = document.getElementById('roble-waste');
  const robleWasteBar = document.getElementById('roble-waste-bar');
  const robleReincEl = document.getElementById('roble-reincorporated');

  const comBuysEl = document.getElementById('com-buys');
  const comCostEl = document.getElementById('com-cost');
  const comCostBar = document.getElementById('com-cost-bar');
  const comWasteEl = document.getElementById('com-waste');
  const comWasteBar = document.getElementById('com-waste-bar');

  const netSavingsEl = document.getElementById('net-savings');
  const netWasteEl = document.getElementById('net-waste');
  const simExplanationEl = document.getElementById('sim-explanation');

  const formatMXN = (val) => `$${Math.round(val).toLocaleString('es-MX')} MXN`;

  const updateComparator = () => {
    if (!productSelect || !yearsRange) return;
    const item = PRODUCTS[productSelect.value] || PRODUCTS.comedor;
    const years = Number(yearsRange.value);
    yearsOutput.textContent = `${years} ${years === 1 ? 'año' : 'años'}`;

    const maintEvents = Math.floor(years / 6);
    const robleCost = item.robleInitial + maintEvents * item.robleMaintCost;
    const reincorporatedKg = maintEvents * item.robleMaintKg;

    const comBuys = Math.max(1, Math.ceil(years / item.comLifespan));
    const comCost = comBuys * item.comInitial;
    const comWasteKg = (comBuys - 1) * item.comWeightKg;

    const maxCost = Math.max(robleCost, comCost, 1);
    const robleCostPct = Math.round((robleCost / maxCost) * 100);
    const comCostPct = Math.round((comCost / maxCost) * 100);
    const comWastePct = comWasteKg > 0 ? 100 : 0;

    robleBuysEl.textContent = '1 unidad';
    robleCostEl.textContent = formatMXN(robleCost);
    robleCostBar.style.width = `${robleCostPct}%`;
    robleWasteEl.textContent = '0 kg';
    robleWasteBar.style.width = '0%';

    if (maintEvents === 0) {
      robleReincEl.textContent =
        'Sin sustitución de piezas requerida durante los primeros 5 años con ajuste manual periódico.';
    } else {
      robleReincEl.textContent = `Incluye ${maintEvents} ${maintEvents === 1 ? 'mantenimiento preventivo' : 'mantenimientos preventivos'}; ${reincorporatedKg} kg de madera sustituida se reincorporan a composta o remanufactura.`;
    }

    comBuysEl.textContent = `${comBuys} ${comBuys === 1 ? 'unidad' : 'unidades'}`;
    comCostEl.textContent = formatMXN(comCost);
    comCostBar.style.width = `${comCostPct}%`;
    comWasteEl.textContent = `${comWasteKg} kg`;
    comWasteBar.style.width = `${comWastePct}%`;

    const netDiff = comCost - robleCost;
    if (netDiff >= 0) {
      netSavingsEl.textContent = `+${formatMXN(netDiff)} ahorrados`;
    } else {
      netSavingsEl.textContent = `${formatMXN(Math.abs(netDiff))} diferencia inicial`;
    }

    netWasteEl.textContent = `${comWasteKg} kg evitados`;

    if (comBuys === 1) {
      simExplanationEl.textContent = `En los primeros ${years} ${years === 1 ? 'año' : 'años'}, el mueble comercial tiene un precio de entrada menor, pero su estructura con grapas ocultas y aglomerado no admite refacciones al fatigarse.`;
    } else {
      simExplanationEl.textContent = `En ${years} años, el esquema desechable obliga a adquirir ${comBuys} unidades y descartar ${comWasteKg} kg de aglomerado con resinas, mientras el mueble modular conserva su estructura base.`;
    }
  };

  if (productSelect && yearsRange) {
    productSelect.addEventListener('change', updateComparator);
    yearsRange.addEventListener('input', updateComparator);
    updateComparator();
  }

  const NODES = {
    solar: {
      title: 'Sistema fotovoltaico (6.6 kWp)',
      energy:
        'Genera aproximadamente 820 kWh/mes en corriente continua convertida mediante inversor interconectado, cubriendo la demanda diurna de corte, cepillado y carga de baterías.',
      impact:
        'Los paneles sobre la cubierta metálica actúan como barrera térmica pasiva que reduce la radiación directa al interior del taller, disminuyendo la demanda de climatización en zona urbana pavimentada.',
      risk:
        'Evita emisiones indirectas equivalentes a ~360 kg CO₂e/mes respecto al consumo promedio de la red termoeléctrica nacional.'
    },
    taller: {
      title: 'Taller Roble (Consumo productivo)',
      energy:
        'Opera sierras, cepillo, taladros, sistema de extracción de polvo e iluminación LED con una demanda mensual promedio de ~690 kWh, además de recargar el triciclo eléctrico de reparto.',
      impact:
        'Transforma un taller urbano convencional en unidad productiva limpia sin combustión ni solventes, generando empleo local y mobiliario reparable para la misma colonia.',
      risk:
        'Elimina fugas de lubricantes, vapores tóxicos en zona habitacional y traslados diarios en vehículos de combustión interna.'
    },
    cfe: {
      title: 'Red CFE (Medición neta bidireccional)',
      energy:
        'Recibe un excedente estimado de ~130 kWh/mes durante horas de baja operación o fines de semana bajo contrato de interconexión (Net Metering), y provee respaldo eléctrico en días nublados.',
      impact:
        'Al autogenerar su consumo diurno e inyectar excedentes en horario solar pico, reduce la saturación térmica del transformador de distribución de la calle.',
      risk:
        'Evita depender de bancos de baterías de plomo o litio de gran escala para almacenamiento estacionario, reduciendo residuos peligrosos.'
    },
    entorno: {
      title: 'Entorno modificado (Colonia, escuela y parque)',
      energy:
        'No demanda conexión eléctrica directa del taller; recibe beneficios materiales y ambientales mediante entregas en transporte eléctrico, mobiliario rehabilitado y biomasa compostable.',
      impact:
        'Fortalece el arbolado urbano con 1.1 t/año de aserrín limpio compostado, mitiga la isla de calor de la manzana y provee equipamiento escolar durable.',
      risk:
        'Contrarresta la degradación del suelo urbano y el déficit de mobiliario en espacios públicos y planteles educativos cercanos.'
    }
  };

  const flowNodes = document.querySelectorAll('.flow-node');
  const nodeTitle = document.getElementById('node-title');
  const nodeEnergy = document.getElementById('node-energy');
  const nodeImpact = document.getElementById('node-impact');
  const nodeRisk = document.getElementById('node-risk');

  const selectNode = (id) => {
    const info = NODES[id];
    if (!info) return;

    flowNodes.forEach((node) => {
      const isTarget = node.getAttribute('data-node') === id;
      node.classList.toggle('is-selected', isTarget);
      node.setAttribute('aria-pressed', String(isTarget));
      const rect = node.querySelector('rect.node-rect');
      if (rect) {
        rect.setAttribute('fill', isTarget ? '#f1f1ee' : '#ffffff');
        rect.setAttribute('stroke', isTarget ? '#141413' : '#dcdcd6');
        rect.setAttribute('stroke-width', isTarget ? '2' : '1.4');
      }
    });

    nodeTitle.textContent = info.title;
    nodeEnergy.textContent = info.energy;
    nodeImpact.textContent = info.impact;
    nodeRisk.textContent = info.risk;
  };

  flowNodes.forEach((node) => {
    const id = node.getAttribute('data-node');
    node.addEventListener('click', () => selectNode(id));
    node.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        selectNode(id);
      }
    });
  });

  const filterButtons = document.querySelectorAll('[data-filter]');
  const registryRows = document.querySelectorAll('#registry-table tbody tr');
  const filterCount = document.getElementById('filter-count');
  const totalRows = registryRows.length;

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-filter') || 'todos';
      filterButtons.forEach((item) => item.classList.toggle('is-active', item === btn));

      let visible = 0;
      registryRows.forEach((row) => {
        const rowCat = row.getAttribute('data-category');
        const show = category === 'todos' || rowCat === category;
        row.classList.toggle('is-hidden', !show);
        if (show) visible += 1;
      });

      if (filterCount) {
        filterCount.textContent = `Mostrando ${visible} de ${totalRows} registros`;
      }
    });
  });

  const btnPrint = document.getElementById('btn-print');
  if (btnPrint) {
    btnPrint.addEventListener('click', () => {
      window.print();
    });
  }
});
