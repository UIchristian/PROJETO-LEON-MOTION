export type Language = 'en' | 'pt' | 'es';

export interface TranslationSchema {
  // General Header & Metadata
  fileStatus: string;
  restricted: string;
  department: string;
  classifiedTitle: string;
  dossierId: string;
  subjectName: string;
  tagline: string;
  originLabel: string;
  originValue: string;
  statusLabel: string;
  statusValue: string;
  clearanceLabel: string;
  clearanceValue: string;
  stampText: string;
  descentText: string;

  // Dossier Section
  dossierTitle: string;
  roleLabel: string;
  roleValue: string;
  trainingLabel: string;
  trainingValue: string;
  specLabel: string;
  specValue: string;
  threatLabel: string;
  threatValue: string;
  dossierHeadline: string;
  dossierP1: string;
  dossierP2: string;
  dossierP3: string;
  statSuccessLabel: string;
  statSuccessValue: string;
  statExperienceLabel: string;
  statExperienceValue: string;
  statStatusLabel: string;
  statStatusValue: string;

  // Timeline Section
  timelineSection: string;
  timelineTitle: string;
  timelineSubtitle: string;
  caseLabel: string;
  audioArchive: string;
  noImage: string;
  re2Synopsis: string;
  re4Synopsis: string;
  re6Synopsis: string;
  cgSynopsis: string;
  requiemSynopsis: string;

  // Arsenal Section
  arsenalSection: string;
  arsenalTitle: string;
  inventorySubtitle: string;
  firepowerLabel: string;
  durabilityLabel: string;
  illuminationLabel: string;
  recoveryLabel: string;
  
  matildaName: string;
  matildaDesc: string;
  matildaAmmo: string;
  matildaCap: string;
  matildaRecoil: string;
  
  knifeName: string;
  knifeDesc: string;
  knifeMaterial: string;
  knifeLength: string;
  knifeDamage: string;
  
  flashlightName: string;
  flashlightDesc: string;
  flashlightSource: string;
  flashlightLumens: string;
  flashlightRange: string;
  
  herbName: string;
  herbDesc: string;
  herbFormulation: string;
  herbAntidote: string;
  herbPotency: string;

  // Footer Section
  legalTitle: string;
  legalText: string;
  creditText: string;
  returnTop: string;
}

export const translations: Record<Language, TranslationSchema> = {
  en: {
    fileStatus: 'FILE STATUS: RESTRICTED',
    restricted: 'RESTRICTED',
    department: 'DEP: US_STRATCOM',
    classifiedTitle: 'CLASSIFIED DOSSIER // L.S.K. 081998',
    dossierId: 'Dossier ID: LSK-1998',
    subjectName: 'Subject Name //',
    tagline: 'Outbreak survivor. Former rookie cop. Tactical asset. Defined by every biological threat he faces, and the absolute refusal to die.',
    originLabel: 'ORIGIN:',
    originValue: 'RACCOON CITY (R.P.D.)',
    statusLabel: 'STATUS:',
    statusValue: 'ACTIVE OUTBREAK ASSET',
    clearanceLabel: 'CLEARANCE:',
    clearanceValue: 'LEVEL 5 (RESTRICTED)',
    stampText: 'SURVIVOR [RE-OUTBREAK]',
    descentText: 'Descent into history',

    dossierTitle: 'Dossier // Profile',
    roleLabel: 'ROLE:',
    roleValue: 'U.S. Secret Service Division / DSO (Division of Security Operations)',
    trainingLabel: 'ORIGIN & TRAINING:',
    trainingValue: 'Raccoon City Police Academy / Special Agent Combat Program',
    specLabel: 'SPECIALIZATION:',
    specValue: 'CQC, Tactical Handguns, Hostage Retrieval, Biohazard Mitigation',
    threatLabel: 'THREAT ENCOUNTERS:',
    threatValue: 'T-Virus, Las Plagas, C-Virus, Megamycete Incidents',
    dossierHeadline: 'A Life Forged In Biological Warfare',
    dossierP1: 'Leon S. Kennedy’s introduction to law enforcement was a baptism of fire. Arriving in Raccoon City on September 29, 1998 for his first day as a police officer, he found a city already consumed by Umbrella’s catastrophic viral leak. Surviving the chaos forged him into something far more than an officer.',
    dossierP2: 'Recognizing his resilience and survival capacity under extreme biohazard conditions, the U.S. government selected Leon for a specialized tactical division. He transitioned from rookie officer to an elite presidential security advisor and covert agent.',
    dossierP3: 'For nearly three decades, Leon has been sent into the epicenter of planetary bioterrorism. He walks into situations deemed irrecoverable, neutralizing threats that break ordinary forces, haunted by the dead but driven to protect the living.',
    statSuccessLabel: 'Outbreak Clearance',
    statSuccessValue: '100% SUCCESS',
    statExperienceLabel: 'Combat Experience',
    statExperienceValue: '28+ YEARS',
    statStatusLabel: 'Subject Status',
    statStatusValue: 'ACTIVE SERVICE',

    timelineSection: 'Chronological Logs',
    timelineTitle: 'DESCENT THROUGH HISTORY',
    timelineSubtitle: 'Subject Outbreak Records // Raccoon City to Present',
    caseLabel: 'CASE',
    audioArchive: 'SECURE AUDIO ARCHIVE RECORDINGS',
    noImage: 'NO IMAGE AVAILABLE FOR DECLASSIFIED ARCHIVES',
    re2Synopsis: "Leon's first day as a Raccoon City police officer collides with the zombie outbreak; he fights through the fallen city alongside Claire Redfield. Together, they navigate the R.P.D. precinct and Umbrella's underground labs to escape the self-destructing city. (Remade in 2019.)",
    re4Synopsis: "Now a specialized federal agent reporting directly to the President, Leon is dispatched to rural Spain to rescue Ashley Graham, the president's daughter, from the Los Iluminados cult and the parasitic Las Plagas outbreak. (Remade in 2023.)",
    re6Synopsis: 'Leon faces global bioterror outbreaks in Tall Oaks and Lanshiang, China. Partnered with Helena Harper, they uncover a conspiracy involving the National Security Advisor and the highly infectious C-Virus outbreak.',
    cgSynopsis: 'Expanded tactical appearances across CGI film entries including Degeneration (Harvardville Airport outbreak), Damnation (Eastern Slav Republic civil war), Vendetta (New York virus containment), and the Netflix series Infinite Darkness (White House infiltration).',
    requiemSynopsis: 'An older, grizzled Leon returns as a dual protagonist alongside FBI analyst Grace Ashcroft, their fates intertwined as they investigate deaths tied to the 1998 Raccoon City incident. Leon drives the high-tension, action-heavy tactical sweeps.',

    arsenalSection: 'Tactical Inventory',
    arsenalTitle: 'SURVIVAL ARSENAL',
    inventorySubtitle: 'Subject Standard Loadout // Biohazard Operations',
    firepowerLabel: 'FIREPOWER:',
    durabilityLabel: 'DURABILITY:',
    illuminationLabel: 'ILLUMINATION:',
    recoveryLabel: 'RECOVERY:',
    
    matildaName: 'Matilda Handgun',
    matildaDesc: "Leon's signature 9mm handgun. Custom fitted with a polymer frame, offering high accuracy and a 3-round burst stock attachment option.",
    matildaAmmo: '9X19MM PARABELLUM',
    matildaCap: '15 ROUNDS',
    matildaRecoil: 'MINIMAL',
    
    knifeName: 'Combat Knife',
    knifeDesc: 'A standard-issue tactical knife made of high-durability carbon steel. Essential for close-quarters parrying, escapes, and finishing downed targets.',
    knifeMaterial: 'M9 CARBON ALLOY',
    knifeLength: '7.5 INCHES',
    knifeDamage: 'CRITICAL CLOSE-RANGE',
    
    flashlightName: 'Tactical Flashlight',
    flashlightDesc: 'Ultra-bright military-grade LED flashlight. Heavy metal housing. Pierces through absolute shadow to reveal pathways and expose optical vulnerabilities in outbreaks.',
    flashlightSource: 'LITHIUM CR123A',
    flashlightLumens: '1,200 ANSI',
    flashlightRange: '150 METERS',
    
    herbName: 'Green Herb Outbreak Aid',
    herbDesc: 'A native plant containing strong coagulation and cell-regeneration properties. Can be combined with red or blue herbs to synthesize advanced healing formulas.',
    herbFormulation: 'HERBACEOUS CRUSH',
    herbAntidote: 'VIRAL RETARDANT',
    herbPotency: 'BASIC (EXPANDABLE)',

    legalTitle: '// LEGAL DISCLAIMER',
    legalText: 'Fan-made project. Leon S. Kennedy and Resident Evil are property of Capcom. This project is not affiliated with or endorsed by Capcom.',
    creditText: 'Built with React and GSAP by Christian',
    returnTop: '[ Return to Top ↑ ]',
  },
  pt: {
    fileStatus: 'STATUS DO ARQUIVO: RESTRITO',
    restricted: 'RESTRITO',
    department: 'DEP: US_STRATCOM',
    classifiedTitle: 'DOSSIÊ CLASSIFICADO // L.S.K. 081998',
    dossierId: 'ID do Dossiê: LSK-1998',
    subjectName: 'Nome do Sujeito //',
    tagline: 'Sobrevivente do surto. Ex-policial novato. Recurso tático. Definido por cada ameaça biológica que enfrenta e pela recusa absoluta de morrer.',
    originLabel: 'ORIGEM:',
    originValue: 'RACCOON CITY (R.P.D.)',
    statusLabel: 'STATUS:',
    statusValue: 'RECURSO ATIVO EM SURTO',
    clearanceLabel: 'CREDENCIAL:',
    clearanceValue: 'NÍVEL 5 (RESTRITO)',
    stampText: 'SOBREVIVENTE [SURTO-RE]',
    descentText: 'Descida pela história',

    dossierTitle: 'Dossiê // Perfil',
    roleLabel: 'FUNÇÃO:',
    roleValue: 'Divisão de Serviço Secreto dos EUA / DSO (Divisão de Operações de Segurança)',
    trainingLabel: 'ORIGEM & TREINAMENTO:',
    trainingValue: 'Academia de Polícia de Raccoon City / Programa de Combate de Agentes Especiais',
    specLabel: 'ESPECIALIZAÇÃO:',
    specValue: 'Combate Corpo a Corpo (CQC), Pistolas Táticas, Resgate de Reféns, Mitigação de Bioameaças',
    threatLabel: 'ENCONTROS COM AMEAÇAS:',
    threatValue: 'Vírus-T, Las Plagas, Vírus-C, Incidentes com Megamiceto',
    dossierHeadline: 'Uma Vida Forjada na Guerra Biológica',
    dossierP1: 'A introdução de Leon S. Kennedy na aplicação da lei foi um batismo de fogo. Ao chegar em Raccoon City em 29 de setembro de 1998 para seu primeiro dia como policial, ele encontrou uma cidade já consumida pelo vazamento viral catastrófico da Umbrella. Sobreviver ao caos moldou-o em algo muito maior que um policial.',
    dossierP2: 'Reconhecendo sua resiliência e capacidade de sobrevivência sob condições extremas de risco biológico, o governo dos EUA selecionou Leon para uma divisão tática especializada. Ele transitou de policial novato a assessor de segurança presidencial de elite e agente secreto.',
    dossierP3: 'Por quase três décadas, Leon tem sido enviado ao epicentro do bioterrorismo planetário. Ele entra em situações consideradas irrecuperáveis, neutralizando ameaças que quebram forças comuns, assombrado pelos mortos, mas motivado a proteger os vivos.',
    statSuccessLabel: 'Resolução de Surtos',
    statSuccessValue: '100% SUCESSO',
    statExperienceLabel: 'Experiência de Combate',
    statExperienceValue: '28+ ANOS',
    statStatusLabel: 'Status do Sujeito',
    statStatusValue: 'SERVIÇO ATIVO',

    timelineSection: 'Registros Cronológicos',
    timelineTitle: 'DESCIDA PELA HISTÓRIA',
    timelineSubtitle: 'Registros de Surtos do Sujeito // Raccoon City ao Presente',
    caseLabel: 'CASO',
    audioArchive: 'GRAVAÇÕES DE ARQUIVO DE ÁUDIO PROTEGIDAS',
    noImage: 'NENHUMA IMAGEM DISPONÍVEL NOS ARQUIVOS SEGUROS',
    re2Synopsis: 'O primeiro dia de Leon como policial de Raccoon City colide com o surto de zumbis; ele luta pela cidade devastada ao lado de Claire Redfield. Juntos, eles navegam pela delegacia da R.P.D. e pelos laboratórios subterrâneos da Umbrella para escapar da cidade em autodestruição. (Recriado em 2019.)',
    re4Synopsis: 'Agora um agente federal especializado respondendo diretamente ao Presidente, Leon é enviado à Espanha rural para resgatar Ashley Graham, a filha do presidente, sequestrada pelo culto Los Iluminados e infectada pelo parasita Las Plagas. (Recriado em 2023.)',
    re6Synopsis: 'Leon enfrenta surtos globais de bioterrorismo em Tall Oaks (EUA) e Lanshiang (China). Em parceria com Helena Harper, eles desmascaram uma conspiração envolvendo o Conselheiro de Segurança Nacional e o altamente infeccioso Vírus-C.',
    cgSynopsis: 'Aparições táticas expandidas em produções de animação CGI, incluindo Degeneration (surto no aeroporto de Harvardville), Damnation (guerra civil na República Eslava Oriental), Vendetta (contenção do vírus em Nova York) e a minissérie da Netflix Infinite Darkness (infiltração na Casa Branca).',
    requiemSynopsis: 'Um Leon mais velho e calejado retorna como co-protagonista ao lado da analista do FBI Grace Ashcroft, com seus destinos entrelaçados enquanto investigam mortes ligadas ao incidente de Raccoon City em 1998. Leon comanda as varreduras táticas de ação pesada.',

    arsenalSection: 'Inventário Tático',
    arsenalTitle: 'ARSENAL DE SOBREVIVÊNCIA',
    inventorySubtitle: 'Equipamento Padrão do Sujeito // Operações de Risco Biológico',
    firepowerLabel: 'PODER DE FOGO:',
    durabilityLabel: 'DURABILIDADE:',
    illuminationLabel: 'ILUMINAÇÃO:',
    recoveryLabel: 'RECUPERAÇÃO:',
    
    matildaName: 'Pistola Matilda',
    matildaDesc: 'Pistola 9mm assinatura de Leon. Equipada sob medida com armação de polímero, oferecendo alta precisão e opção de coronha para rajada de 3 tiros.',
    matildaAmmo: '9X19MM PARABELLUM',
    matildaCap: '15 MUNIÇÕES',
    matildaRecoil: 'MÍNIMO',
    
    knifeName: 'Faca de Combate',
    knifeDesc: 'Uma faca tática padrão feita de aço de carbono de alta durabilidade. Essencial para desvios em combate próximo, esquivas e finalização de alvos derrubados.',
    knifeMaterial: 'LIGA DE CARBONO M9',
    knifeLength: '7.5 POLEGADAS',
    knifeDamage: 'CRÍTICO A CURTA DISTÂNCIA',
    
    flashlightName: 'Lanterna Tática',
    flashlightDesc: 'Lanterna LED de alta potência de nível militar. Corpo de metal robusto. Corta a escuridão absoluta para revelar caminhos e expor vulnerabilidades em surtos.',
    flashlightSource: 'LÍTIO CR123A',
    flashlightLumens: '1.200 ANSI',
    flashlightRange: '150 METROS',
    
    herbName: 'Erva Verde de Cura',
    herbDesc: 'Uma planta nativa com fortes propriedades de coagulação e regeneração celular. Pode ser combinada com ervas vermelhas ou azuis para sintetizar misturas médicas avançadas.',
    herbFormulation: 'MISTURA BOTÂNICA TRITURADA',
    herbAntidote: 'RETARDANTE VIRAL',
    herbPotency: 'BÁSICA (EXPANSÍVEL)',

    legalTitle: '// AVISO LEGAL',
    legalText: 'Projeto feito por fã. Leon S. Kennedy e Resident Evil são propriedade da Capcom. Este projeto não é afiliado ou endossado pela Capcom.',
    creditText: 'Desenvolvido com React e GSAP por Christian',
    returnTop: '[ Retornar ao Topo ↑ ]',
  },
  es: {
    fileStatus: 'ESTADO DO ARCHIVO: RESTRINGIDO',
    restricted: 'RESTRINGIDO',
    department: 'DEP: US_STRATCOM',
    classifiedTitle: 'DOSSIER CLASIFICADO // L.S.K. 081998',
    dossierId: 'ID del Dossier: LSK-1998',
    subjectName: 'Nombre del Sujeto //',
    tagline: 'Sobreviviente al brote. Ex oficial novato. Recurso táctico. Definido por cada amenaza biológica que enfrenta y su absoluta negativa a morir.',
    originLabel: 'ORIGEN:',
    originValue: 'RACCOON CITY (R.P.D.)',
    statusLabel: 'ESTADO:',
    statusValue: 'RECURSO ACTIVO EN BROTE',
    clearanceLabel: 'CREDENCIAL:',
    clearanceValue: 'NIVEL 5 (RESTRINGIDO)',
    stampText: 'SOBREVIVIENTE [BROTE-RE]',
    descentText: 'Descenso por la historia',

    dossierTitle: 'Dossier // Perfil',
    roleLabel: 'CARGO:',
    roleValue: 'División del Servicio Secreto de EE. UU. / DSO (División de Operaciones de Seguridad)',
    trainingLabel: 'ORIGEN Y ENTRENAMIENTO:',
    trainingValue: 'Academia de Policía de Raccoon City / Programa de Combate de Agentes Especiales',
    specLabel: 'ESPECIALIZACIÓN:',
    specValue: 'Combate Cuerpo a Cuerpo (CQC), Pistolas Tácticas, Rescate de Rehenes, Mitigación de Bioamenazas',
    threatLabel: 'ENFRENTAMIENTOS DE AMENAZA:',
    threatValue: 'Virus-T, Plagas, Virus-C, Incidentes de Megamiceta',
    dossierHeadline: 'Una Vida Forjada en la Guerra Biológica',
    dossierP1: 'La introducción de Leon S. Kennedy a la aplicación de la ley fue un bautismo de fuego. Al llegar a Raccoon City el 29 de septiembre de 1998 para su primer día como oficial de policía, encontró una ciudad ya consumida por el escape viral catastrófico de Umbrella. Sobrevivir al caos lo moldeó en algo mucho más grande que un policía.',
    dossierP2: 'Reconociendo su resiliencia y capacidad de supervivencia bajo condiciones extremas de riesgo biológico, el gobierno de los EE. UU. seleccionó a Leon para una división táctica especializada. Pasó de oficial novato a asesor de seguridad presidencial de élite y agente encubierto.',
    dossierP3: 'Durante casi tres décadas, Leon ha sido enviado al epicentro del bioterrorismo planetario. Entra en situaciones consideradas irrecuperables, neutralizando amenazas que destrozan fuerzas comunes, atormentado por los muertos pero impulsado a proteger a los vivos.',
    statSuccessLabel: 'Resolución de Brotes',
    statSuccessValue: '100% ÉXITO',
    statExperienceLabel: 'Experiencia de Combate',
    statExperienceValue: '28+ AÑOS',
    statStatusLabel: 'Estado del Sujeto',
    statStatusValue: 'SERVICIO ACTIVO',

    timelineSection: 'Registros Cronológicos',
    timelineTitle: 'DESCENSO POR LA HISTORIA',
    timelineSubtitle: 'Registros de Brotes del Sujeto // Raccoon City al Presente',
    caseLabel: 'CASO',
    audioArchive: 'GRABACIONES DE ARCHIVO DE AUDIO SEGURAS',
    noImage: 'NINGUNA IMAGEN DISPONIBLE EN LOS ARCHIVOS SEGUROS',
    re2Synopsis: 'El primer día de Leon como policía de Raccoon City choca con el brote de zombis; lucha a través de la ciudad caída junto a Claire Redfield. Juntos, navegan por la comisaría de la R.P.D. y los laboratorios subterráneos de Umbrella para escapar de la ciudad en autodestrucción. (Recreado en 2019.)',
    re4Synopsis: 'Ahora un agente federal especializado que responde directamente al Presidente, Leon es enviado a la España rural para rescatar a Ashley Graham, la hija del presidente, del culto de Los Iluminados y el brote parasitario de Las Plagas. (Recreado en 2023.)',
    re6Synopsis: 'Leon se enfrenta a brotes mundiales de bioterrorismo en Tall Oaks (EE. UU.) y Lanshiang (China). En colaboración con Helena Harper, descubren una conspiración que involucra al Asesor de Seguridad Nacional y el altamente infeccioso Virus-C.',
    cgSynopsis: 'Apariciones tácticas ampliadas en películas CGI, incluyendo Degeneration (brote en el aeropuerto de Harvardville), Damnation (guerra civil en la República Eslava Oriental), Vendetta (contención de virus en Nueva York) y la serie de Netflix Infinite Darkness (infiltración en la Casa Blanca).',
    requiemSynopsis: 'Un Leon más viejo y curtido regresa como coprotagonista junto a la analista del FBI Grace Ashcroft, con sus destinos entrelazados mientras investigan muertes relacionadas con el incidente de Raccoon City de 1998. Leon dirige las secciones de acción táctica intensa.',

    arsenalSection: 'Inventario Táctico',
    arsenalTitle: 'ARSENAL DE SOBREVIVENCIA',
    inventorySubtitle: 'Equipo Estándar del Sujeito // Operaciones de Bioriesgo',
    firepowerLabel: 'PODER DE FUEGO:',
    durabilityLabel: 'DURABILIDAD:',
    illuminationLabel: 'ILUMINACIÓN:',
    recoveryLabel: 'RECUPERACIÓN:',
    
    matildaName: 'Pistola Matilda',
    matildaDesc: 'La pistola de 9 mm característica de Leon. Equipada a medida con armazón de polímero, ofreciendo gran precisión y opción de culata para ráfaga de 3 disparos.',
    matildaAmmo: '9X19MM PARABELLUM',
    matildaCap: '15 BALAS',
    matildaRecoil: 'MÍNIMO',
    
    knifeName: 'Cuchillo de Combate',
    knifeDesc: 'Un cuchillo táctico de dotación hecho de acero al carbono de alta durabilidad. Esencial para bloqueos a corta distancia, esquivas y finalización de objetivos caídos.',
    knifeMaterial: 'ALEACIÓN DE CARBONO M9',
    knifeLength: '7.5 PULGADAS',
    knifeDamage: 'CRÍTICO A CORTA DISTANCIA',
    
    flashlightName: 'Linterna Táctica',
    flashlightDesc: 'Linterna LED de nivel militar de alta potencia. Cuerpo de metal robusto. Atraviesa la oscuridad absoluta para revelar caminos y exponer vulnerabilidades en brotes.',
    flashlightSource: 'LITIO CR123A',
    flashlightLumens: '1.200 ANSI',
    flashlightRange: '150 METROS',
    
    herbName: 'Hierba Verde de Cura',
    herbDesc: 'Una planta nativa con fuertes propiedades de coagulación y regeneración celular. Se puede combinar con hierbas rojas o azules para sintetizar mezclas médicas avanzadas.',
    herbFormulation: 'MASCADA BOTÁNICA TRITURADA',
    herbAntidote: 'RETARDANTE VIRAL',
    herbPotency: 'BÁSICA (EXPANDIBLE)',

    legalTitle: '// AVISO LEGAL',
    legalText: 'Proyecto hecho por fan. Leon S. Kennedy y Resident Evil son propiedad de Capcom. Este proyecto no está afiliado ni respaldado por Capcom.',
    creditText: 'Creado con React y GSAP por Christian',
    returnTop: '[ Retornar al Topo ↑ ]',
  },
};
