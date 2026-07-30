const fullQuestionBank = {
    mathematics: [
        {
            topic: "Limits & Continuity",
            question: "Evaluate \\( \\lim_{x \\to 2} \\frac{x^2 - 4}{x^2 + 4} \\)",
            image: "logo.png", // ✅ ADD IMAGE LINK HERE WHEN NEEDED e.g. "q1-img.png"
            options: ["A. \\(1\\)", "B. \\(0\\)", "C. \\(-\\frac{1}{2}\\)", "D. \\(-1\\)"],
            answer: "B",
            explanation: "Substitute x = 2: \\( \\frac{2^2 - 4}{2^2 + 4} = \\frac{0}{8} = 0 \\)"
        },
        {
            topic: "Limits & Continuity",
            question: "Evaluate \\( \\lim_{x \\to \\infty} \\frac{4 - x^2}{x^2 - 1} \\)",
            image: "", // ✅ Leave empty if no image needed
            options: ["A. \\(1\\)", "B. \\(0\\)", "C. \\(-4\\)", "D. \\(-1\\)"],
            answer: "D",
            explanation: "Divide numerator and denominator by \\(x^2\\): \\( \\frac{\\frac{4}{x^2} - 1}{1 - \\frac{1}{x^2}} \\to \\frac{-1}{1} = -1 \\)"
        },
        {
            topic: "Limits & Continuity",
            question: "Evaluate \\( \\lim_{x \\to 3} \\frac{x - 3}{x^2 - 2x - 3} \\)",
            image: "",
            options: ["A. \\(0\\)", "B. \\(1\\)", "C. \\(\\frac{1}{4}\\)", "D. \\(\\infty\\)"],
            answer: "C",
            explanation: "Factor and cancel \\((x-3)\\): \\( \\frac{1}{x+1} = \\frac{1}{3+1} = \\frac{1}{4} \\)"
        }
    ],
    
    //chemistry questions
    
    chemistry: [
    {
        topic: "Determination of structures of organic compounds",
        question: "Isomerism is best defined as the existence of two or more organic compounds that:",
        image: "",
        options: ["A. Have identical physical properties but different molecular formula", 
                  "B. Possess the same molecular formula but differ in structure or spatial arrangement", 
                  "C. Have the same structural formula but different molecular mass", 
                  "D. Differ only in functional group but share all physical properties"],
        answer: "B",
        explanation: "Isomers share an identical molecular formula, but differ in how atoms are connected (structural isomerism) or how they are oriented in space (stereoisomerism). They almost always show differences in physical or chemical properties."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which pair correctly represents isomers of butane (C₄H₁₀)?",
        image: "",
        options: ["A. CH₃CH₂CH₂CH₃ and CH₃CH(CH₃)CH₃", 
                  "B. CH₃CH₂CH₂CH₃ and CH₃CH₂CH₂CH₂CH₃", 
                  "C. CH₃CH(CH₃)CH₃ and CH₃CH₂CH₂CH₂Br", 
                  "D. CH₃CH₂CH₂CH₃ and CH₃CH=CHCH₃"],
        answer: "A",
        explanation: "n-butane (CH₃CH₂CH₂CH₃) and 2-methylpropane (CH₃CH(CH₃)CH₃) both have formula C₄H₁₀ but different carbon chain arrangements – this is chain isomerism."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Isomers of a compound must always have the same:",
        image: "",
        options: ["A. Structural formula", "B. Physical properties", "C. Chemical reactivity", "D. Molecular formula"],
        answer: "D",
        explanation: "By definition, all isomers share exactly the same molecular formula; differences arise only in structure or spatial arrangement, which changes properties and reactivity."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "The two broad classes of isomerism are:",
        image: "",
        options: ["A. Chain and Position isomerism", 
                  "B. Structural and Stereoisomerism", 
                  "C. Functional and Metamerism", 
                  "D. Tautomerism and Geometrical isomerism"],
        answer: "B",
        explanation: "All isomerism falls into two main groups: **Structural (constitutional)** (different connectivity of atoms) and **Stereo (configurational)** (same connectivity, different 3D orientation)."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Structural (constitutional) isomerism occurs when compounds have:",
        image: "",
        options: ["A. Same structure but different molecular formula", 
                  "B. Same molecular formula but different arrangement of bonded atoms", 
                  "C. Same structure but different spatial orientation", 
                  "D. Same functional group but different molecular mass"],
        answer: "B",
        explanation: "Structural isomers differ in how atoms are bonded or arranged in the chain/position/group, not just their orientation in space."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which is an example of chain isomerism?",
        image: "",
        options: ["A. CH₃CH₂CH₂OH and CH₃CH(OH)CH₃", 
                  "B. CH₃CH₂CH₂CH₃ and CH₃CH(CH₃)CH₃", 
                  "C. CH₃CH₂OH and CH₃OCH₃", 
                  "D. CH₃CH₂OCH₂CH₃ and CH₃OCH₂CH₂CH₃"],
        answer: "B",
        explanation: "Chain isomerism involves differences in the order/branching of the carbon skeleton. Butane and 2-methylpropane are straight-chain vs branched-chain isomers."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Functional group isomerism occurs when isomers have:",
        image: "",
        options: ["A. Same functional group but different carbon chain", 
                  "B. Same molecular formula but different functional groups", 
                  "C. Same functional group in different positions", 
                  "D. Same chain but different cyclic structure"],
        answer: "B",
        explanation: "These isomers share a formula but belong to different homologous series. Example: ethanol (C₂H₅OH, alcohol) and dimethyl ether (CH₃OCH₃, ether)."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which pair shows functional group isomerism?",
        image: "",
        options: ["A. Ethanol and dimethyl ether", 
                  "B. 1-bromopropane and 2-bromopropane", 
                  "C. n-pentane and neopentane", 
                  "D. Cyclobutane and but-1-ene"],
        answer: "A",
        explanation: "Both have formula C₂H₆O, but ethanol has –OH (alcohol) while dimethyl ether has –O– (ether) – different functional groups entirely."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Position isomerism arises due to difference in:",
        image: "",
        options: ["A. Length of carbon chain", 
                  "B. Position of functional group or multiple bond", 
                  "C. Type of functional group present", 
                  "D. Arrangement of atoms in space"],
        answer: "B",
        explanation: "Same carbon chain and same functional group, only the location of the group or double/triple bond changes. Example: 1-chlorobutane vs 2-chlorobutane."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which is an example of position isomerism?",
        image: "",
        options: ["A. CH₃CH₂CH₂Br and CH₃CHBrCH₃", 
                  "B. CH₃CH₂CH₂CH₃ and CH₃CH(CH₃)CH₃", 
                  "C. CH₃COOH and HCOOCH₃", 
                  "D. CH₃CH₂OCH₃ and CH₃OCH₂CH₃"],
        answer: "A",
        explanation: "Both have formula C₃H₇Br, bromoalkane group – only position of Br changes from carbon 1 to carbon 2."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Chain-cycle isomerism is shown by compounds that:",
        image: "",
        options: ["A. Have same formula but one is cyclic and the other is open-chain", 
                  "B. Have same formula but different functional groups", 
                  "C. Differ only in position of a substituent", 
                  "D. Are interconvertible via proton shift"],
        answer: "A",
        explanation: "Example: cyclobutane (cyclic C₄H₈) and but-1-ene (open-chain alkene C₄H₈) – same formula, different structure type."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Metamerism is a type of isomerism common in:",
        image: "",
        options: ["A. Alkanes", "B. Ethers, ketones and amines", "C. Alkenes", "D. Carboxylic acids"],
        answer: "B",
        explanation: "Metamerism occurs when the same functional group is attached to different alkyl groups on either side. Most common in ethers (R–O–R'), ketones, and secondary amines."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which pair shows metamerism?",
        image: "",
        options: ["A. CH₃CH₂OCH₂CH₃ and CH₃OCH₂CH₂CH₃", 
                  "B. CH₃CH₂OH and CH₃OCH₃", 
                  "C. CH₃CH₂CH₂OH and CH₃CH(OH)CH₃", 
                  "D. CH₃CH₂CH₂CH₃ and CH₃CH(CH₃)CH₃"],
        answer: "A",
        explanation: "Both are ethers (C₄H₁₀O); ethoxyethane has two ethyl groups, 1-methoxypropane has methyl + propyl – different alkyl distribution around –O–."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Tautomerism differs from other isomerism types because:",
        image: "",
        options: ["A. It involves permanent structural difference", 
                  "B. Isomers are rapidly interconvertible via proton transfer and exist in equilibrium", 
                  "C. It only occurs in cyclic compounds", 
                  "D. It does not change functional groups"],
        answer: "B",
        explanation: "Tautomers dynamically convert into each other, usually via moving a hydrogen atom and rearranging bonds (e.g., keto ⇌ enol). They are not resonance forms."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Keto-enol tautomerism is shown by:",
        image: "",
        options: ["A. Propanone and prop-1-en-2-ol", 
                  "B. Ethanol and dimethyl ether", 
                  "C. Cyclohexane and hex-1-ene", 
                  "D. Butane and 2-methylpropane"],
        answer: "A",
        explanation: "Propanone (keto form, C=O) converts to prop-1-en-2-ol (enol form, C=C–OH) via proton shift – classic tautomerism."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Stereoisomerism is defined as isomers with:",
        image: "",
        options: ["A. Same molecular formula and same atom connectivity, different 3D arrangement", 
                  "B. Same formula but different connectivity", 
                  "C. Same formula but different functional groups", 
                  "D. Same formula but different carbon chain length"],
        answer: "A",
        explanation: "Stereoisomers have identical bonding order; only their orientation in three-dimensional space differs."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "The two main subclasses of configurational stereoisomers are:",
        image: "",
        options: ["A. Conformational and Geometrical isomers", 
                  "B. Geometrical (cis-trans) and Optical isomers", 
                  "C. Chain and Position isomers", 
                  "D. Metamerism and Tautomerism"],
        answer: "B",
        explanation: "Configurational isomers cannot be interconverted without breaking bonds; they are split into **geometrical (cis-trans)** and **optical** isomers."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "A chiral molecule is one that:",
        image: "",
        options: ["A. Has a plane of symmetry", 
                  "B. Is superimposable on its mirror image", 
                  "C. Is non‑superimposable on its mirror image", 
                  "D. Contains only single bonds"],
        answer: "C",
        explanation: "Chiral molecules lack symmetry and cannot be overlapped exactly with their mirror image – this is the requirement for optical activity."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "A chiral centre (asymmetric carbon) is a carbon atom bonded to:",
        image: "",
        options: ["A. Two identical groups and two different groups", 
                  "B. Four different atoms or groups", 
                  "C. At least one double bond", 
                  "D. Only hydrogen and carbon atoms"],
        answer: "B",
        explanation: "A tetrahedral carbon with **four distinct substituents** is the most common chiral centre; no plane of symmetry exists through this atom."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which compound contains a chiral centre?",
        image: "",
        options: ["A. CH₃CH₂CH₃", "B. CH₃CH(OH)COOH (lactic acid)", "C. CH₃CH₂Br", "D. CH₃COCH₃"],
        answer: "B",
        explanation: "The central carbon in lactic acid is bonded to –H, –OH, –CH₃, and –COOH – four completely different groups, making it chiral."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which of these is NOT chiral?",
        image: "",
        options: ["A. 2‑butanol", "B. 2‑bromobutane", "C. 3‑bromopentane", "D. 2‑hydroxypropanoic acid"],
        answer: "C",
        explanation: "3‑bromopentane has Br on carbon 3, which is bonded to two identical ethyl groups (–CH₂CH₃) – not four different groups, so no chirality."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Geometrical (cis‑trans) isomerism arises due to:",
        image: "",
        options: ["A. Free rotation around single bonds", 
                  "B. Restricted rotation around double bonds or in rings", 
                  "C. Presence of chiral centres", 
                  "D. Different functional groups"],
        answer: "B",
        explanation: "Rotation around C=C or in small rings is blocked, so substituents stay fixed on one side or the other – creating cis/trans forms."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which compound can show cis‑trans isomerism?",
        image: "",
        options: ["A. CH₃CH=C(CH₃)₂", "B. CH₃CH=CHCH₃", "C. (CH₃)₂C=C(CH₃)₂", "D. CH₂=CHCH₃"],
        answer: "B",
        explanation: "But‑2‑ene has different groups on each end of the double bond (CH₃ and H on both carbons), so cis and trans forms exist. The others have identical groups on one carbon."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Optical isomers are named because they:",
        image: "",
        options: ["A. Have coloured structures", 
                  "B. Rotate the plane of plane‑polarized light", 
                  "C. Absorb all light wavelengths", 
                  "D. Form crystalline solids"],
        answer: "B",
        explanation: "Their ability to rotate polarized light – to the right (dextrorotatory, +/d) or left (laevorotatory, –/l) – is called optical activity."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "The instrument used to measure optical rotation is a:",
        image: "",
        options: ["A. Spectrometer", "B. Polarimeter", "C. Calorimeter", "D. Manometer"],
        answer: "B",
        explanation: "A polarimeter passes plane‑polarized light through the sample and measures how much the plane of rotation changes."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Enantiomers are pairs of stereoisomers that are:",
        image: "",
        options: ["A. Mirror images that are superimposable", 
                  "B. Non‑superimposable mirror images", 
                  "C. Different at only one chiral centre", 
                  "D. Identical in all properties"],
        answer: "B",
        explanation: "Enantiomers are exact mirror images but cannot be overlapped; they differ only in direction of light rotation and interaction with other chiral molecules."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Diastereomers are stereoisomers that are:",
        image: "",
        options: ["A. Non‑mirror images of each other", 
                  "B. Always mirror images", 
                  "C. Identical except for light rotation", 
                  "D. Rapidly interconvertible"],
        answer: "A",
        explanation: "Any stereoisomers that are NOT enantiomers are diastereomers – they have different physical and chemical properties."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Conformational isomers differ from configurational isomers because they:",
        image: "",
        options: ["A. Cannot be interconverted without breaking bonds", 
                  "B. Interconvert freely via rotation around single bonds", 
                  "C. Have different functional groups", 
                  "D. Are always chiral"],
        answer: "B",
        explanation: "Conformers are just different shapes from rotation around single bonds; they are not separate isolable compounds under normal conditions."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which statement about tautomers is TRUE?",
        image: "",
        options: ["A. They are identical to resonance structures", 
                  "B. They exist in dynamic equilibrium and change functional groups", 
                  "C. They have different molecular formulas", 
                  "D. They cannot be separated"],
        answer: "B",
        explanation: "Tautomers involve actual movement of atoms (usually H) and bond changes; resonance only moves electrons – they are NOT the same thing."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "How many structural isomers exist for C₄H₁₀?",
        image: "",
        options: ["A. 1", "B. 2", "C. 3", "D. 4"],
        answer: "B",
        explanation: "Only two: n‑butane (straight chain) and 2‑methylpropane (branched) – both C₄H₁₀."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which compound shows functional group isomerism with propanal (CH₃CH₂CHO)?",
        image: "",
        options: ["A. Propanone (CH₃COCH₃)", "B. Propan‑1‑ol", "C. Propanoic acid", "D. Propyne"],
        answer: "A",
        explanation: "Both have formula C₃H₆O; aldehyde (–CHO) vs ketone (–CO–) – different functional groups."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "For C₄H₉Br, how many position isomers exist ignoring chain differences?",
        image: "",
        options: ["A. 2", "B. 3", "C. 4", "D. 5"],
        answer: "A",
        explanation: "For straight chain butane: 1‑bromobutane and 2‑bromobutane; branched gives more, but position isomers differ only in Br location."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which compound cannot show cis‑trans isomerism?",
        image: "",
        options: ["A. CH₃CH=CHCH₂CH₃", "B. CH₃CH=CClCH₃", "C. CH₂=CHCH₂CH₃", "D. CH₃CH=CHCl"],
        answer: "C",
        explanation: "Prop‑1‑ene has two identical H atoms on one carbon of the double bond – no cis/trans possible."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "A compound with n chiral centres can have a maximum of how many stereoisomers?",
        image: "",
        options: ["A. n", "B. 2n", "C. 2ⁿ", "D. n²"],
        answer: "C",
        explanation: "Maximum number = 2 raised to the number of chiral centres; fewer if symmetry makes some forms identical (meso forms)."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "A meso compound is optically inactive because:",
        image: "",
        options: ["A. It has no chiral centres", 
                  "B. It has chiral centres but also an internal plane of symmetry", 
                  "C. It is a racemic mixture", 
                  "D. It contains only one enantiomer"],
        answer: "B",
        explanation: "It has chiral centres but is symmetric – the rotation from one half cancels the rotation from the other half."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "A racemic mixture is:",
        image: "",
        options: ["A. One pure enantiomer", 
                  "B. Equal mixture of two enantiomers", 
                  "C. Mixture of two diastereomers", 
                  "D. A meso compound"],
        answer: "B",
        explanation: "Equal amounts of (+) and (–) forms; rotations cancel exactly, so overall optical activity is zero."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which formula shows metamerism?",
        image: "",
        options: ["A. CₙH₂ₙ₊₂", "B. CₙH₂ₙ₊₁O", "C. CₙH₂ₙ₊₂O (ethers)", "D. CₙH₂ₙO₂"],
        answer: "C",
        explanation: "Ethers of formula R–O–R' show metamerism when R and R' change while total C count stays same."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "The number of geometrical isomers for CH₃‑CH=CH‑CH=CH‑Cl is:",
        image: "",
        options: ["A. 2", "B. 3", "C. 4", "D. 8"],
        answer: "C",
        explanation: "Two independent double bonds, each can be cis or trans: 2 × 2 = 4 total geometrical isomers."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which is an achiral molecule?",
        image: "",
        options: ["A. 2‑chlorobutane", "B. 1,1‑dichloroethane", "C. lactic acid", "D. 2‑bromopropanoic acid"],
        answer: "B",
        explanation: "Carbon‑1 has two identical Cl atoms – no four different groups, so no chirality."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Structural isomerism does NOT include:",
        image: "",
        options: ["A. Chain isomerism", "B. Position isomerism", "C. Geometrical isomerism", "D. Metamerism"],
        answer: "C",
        explanation: "Geometrical isomerism is stereoisomerism – same connectivity, different spatial arrangement; all others are structural."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Isomerism is most common in carbon compounds because carbon:",
        image: "",
        options: ["A. Is very electronegative", 
                  "B. Forms four strong bonds and chains/branches easily", 
                  "C. Has low atomic mass", 
                  "D. Reacts with few elements"],
        answer: "B",
        explanation: "Carbon’s ability to bond to itself and form chains, rings, branches and multiple bonds gives rise to huge numbers of isomers."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which pair are functional group isomers of C₂H₄O₂?",
        image: "",
        options: ["A. CH₃COOH and HCOOCH₃", 
                  "B. CH₃CH₂OH and CH₃OCH₃", 
                  "C. CH₃CH₂CHO and CH₃COCH₃", 
                  "D. CH₃CH₂CH₂OH and CH₃CH(OH)CH₃"],
        answer: "A",
        explanation: "Ethanoic acid (carboxylic acid) and methyl methanoate (ester) – same formula, different functional groups."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Tautomerism involves movement of which particle?",
        image: "",
        options: ["A. Electron only", "B. Proton (H⁺)", "C. Neutron", "D. Whole alkyl group"],
        answer: "B",
        explanation: "Almost always a hydrogen nucleus (proton) shifts between atoms, followed by bond rearrangement."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which shows chain‑cycle isomerism?",
        image: "",
        options: ["A. Cyclohexane and hex‑1‑ene", 
                  "B. Cyclopropane and propene", 
                  "C. Ethanol and dimethyl ether", 
                  "D. Butane and 2‑methylpropane"],
        answer: "B",
        explanation: "Both C₃H₆ – one cyclic saturated alkane, one open‑chain alkene."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which statement about enantiomers is CORRECT?",
        image: "",
        options: ["A. They have different melting points", 
                  "B. They rotate plane‑polarized light equally but opposite directions", 
                  "C. They react differently with all reagents", 
                  "D. They have different boiling points"],
        answer: "B",
        explanation: "Enantiomers have identical physical properties except direction of optical rotation; they differ only with other chiral substances."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "How many structural isomers exist for C₄H₉Cl?",
        image: "",
        options: ["A. 2", "B. 3", "C. 4", "D. 5"],
        answer: "C",
        explanation: "1‑chlorobutane, 2‑chlorobutane, 1‑chloro‑2‑methylpropane, 2‑chloro‑2‑methylpropane – total four."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which compound shows optical activity?",
        image: "",
        options: ["A. 3‑methylhexane", "B. Propane", "C. 2,3‑dimethylbutane", "D. 2‑methylpropane"],
        answer: "A",
        explanation: "Carbon‑3 in 3‑methylhexane has four different groups – ethyl, propyl, methyl, hydrogen – so chiral and optically active."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "The term stereocentre applies to any atom where:",
        image: "",
        options: ["A. Swapping two groups creates a new stereoisomer", 
                  "B. Only single bonds exist", 
                  "C. Four identical groups are attached", 
                  "D. No double bonds are present"],
        answer: "A",
        explanation: "A stereocentre includes chiral carbons and also carbons in double bonds where cis/trans isomerism occurs."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which is NOT a type of structural isomerism?",
        image: "",
        options: ["A. Chain isomerism", "B. Functional isomerism", "C. Optical isomerism", "D. Metamerism"],
        answer: "C",
        explanation: "Optical isomerism is stereoisomerism – all others are structural/constitutional isomerism."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "When does geometrical isomerism NOT occur?",
        image: "",
        options: ["A. Around C=C bonds", 
                  "B. In cyclic systems", 
                  "C. When one carbon in the double bond has two identical groups", 
                  "D. Around C=N bonds"],
        answer: "C",
        explanation: "If either carbon of the double bond carries two identical groups, swapping them gives the same molecule – no cis/trans possible."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "How many isomers exist for dichlorobenzene?",
        image: "",
        options: ["A. 2", "B. 3", "C. 4", "D. 5"],
        answer: "B",
        explanation: "Ortho‑ (1,2‑), meta‑ (1,3‑), para‑ (1,4‑) – three position isomers."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which pair represents metamers of C₅H₁₂O?",
        image: "",
        options: ["A. CH₃CH₂OCH₂CH₂CH₃ and CH₃OCH₂CH₂CH₂CH₃", 
                  "B. CH₃CH₂CH₂CH₂OH and CH₃CH(OH)CH₂CH₃", 
                  "C. CH₃CH₂CH₂OH and CH₃OCH₂CH₃", 
                  "D. Pentane and 2‑methylbutane"],
        answer: "A",
        explanation: "Both are ethers; different alkyl groups attached to oxygen – classic metamerism."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which is the CORRECT classification for CH₃CH=CHCH₃?",
        image: "",
        options: ["A. Shows optical isomerism", 
                  "B. Shows geometrical isomerism", 
                  "C. Shows functional group isomerism", 
                  "D. Has no isomers"],
        answer: "B",
        explanation: "But‑2‑ene has cis and trans forms due to restricted rotation around the double bond."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which compound cannot exist as enantiomers?",
        image: "",
        options: ["A. CH₃CH(OH)COOH", "B. CH₃CH(OH)CH₂CH₃", "C. CH₃CH₂CH₂CH₃", "D. CH₃CHClCH₂CH₃"],
        answer: "C",
        explanation: "n‑butane has no carbon with four different groups – no chirality, so no enantiomers."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Isomers with same molecular formula and same functional group but different alkyl arrangement around it are called:",
        image: "",
        options: ["A. Position isomers", "B. Metamers", "C. Chain isomers", "D. Tautomers"],
        answer: "B",
        explanation: "This is the exact definition of metamerism – common in ethers, ketones, amines."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Keto‑enol tautomerism is favoured when:",
        image: "",
        options: ["A. The enol form is stabilized by resonance or hydrogen bonding", 
                  "B. No double bonds exist", 
                  "C. The compound is an alkane", 
                  "D. Only single bonds are present"],
        answer: "A",
        explanation: "Enol form is usually less stable, but conjugation or intramolecular H‑bonding can make it significant."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which best describes the relationship between cyclobutane and but‑1‑ene?",
        image: "",
        options: ["A. Chain isomers", "B. Functional isomers", "C. Chain‑cycle isomers", "D. Position isomers"],
        answer: "C",
        explanation: "Same formula C₄H₈; one saturated ring, one unsaturated open chain."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which of the following is optically inactive but has chiral centres?",
        image: "",
        options: ["A. Pure enantiomer", "B. Racemic mixture", "C. Meso compound", "D. Single chiral molecule"],
        answer: "C",
        explanation: "Meso compounds have chiral carbons but an internal plane of symmetry cancels optical activity."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "The number of geometrical isomers for CH₃CH=CClCH₃ is:",
        image: "",
        options: ["A. 1", "B. 2", "C. 3", "D. 4"],
        answer: "B",
        explanation: "One double bond with different groups on each carbon – cis and trans only."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which shows functional group isomerism?",
        image: "",
        options: ["A. CH₃COCH₃ and CH₃CH₂CHO", 
                  "B. CH₃CH₂CH₂Cl and CH₃CHClCH₃", 
                  "C. CH₃CH₂CH₂CH₃ and CH₃CH(CH₃)₂", 
                  "D. CH₃CH₂OCH₃ and CH₃OCH₂CH₃"],
        answer: "A",
        explanation: "Propanone (ketone) and propanal (aldehyde) – same formula C₃H₆O, different functional groups."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which is a CORRECT pair of stereoisomer types?",
        image: "",
        options: ["A. Optical and Geometrical", 
                  "B. Chain and Functional", 
                  "C. Metamerism and Tautomerism", 
                  "D. Position and Chain"],
        answer: "A",
        explanation: "Both belong to stereoisomerism; all others are structural isomerism types."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which carbon atom is a chiral centre?",
        image: "",
        options: ["A. –CH₂–", "B. –C(CH₃)₂–", "C. –CH(OH)CH₃", "D. –CH₃"],
        answer: "C",
        explanation: "The central carbon has –H, –OH, –CH₃, and another group – four different substituents."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Constitutional isomers is another name for:",
        image: "",
        options: ["A. Stereoisomers", "B. Structural isomers", "C. Enantiomers", "D. Diastereomers"],
        answer: "B",
        explanation: "Constitutional = structural – refers to differences in atom connectivity."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which alkane derivative is optically active?",
        image: "",
        options: ["A. 2‑chloropropane", "B. 1‑chlorobutane", "C. 2‑chlorobutane", "D. 1‑chloropropane"],
        answer: "C",
        explanation: "Carbon‑2 in 2‑chlorobutane has –H, –Cl, –CH₃, –CH₂CH₃ – four distinct groups."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which of the following is NOT a structural isomer of C₄H₈?",
        image: "",
        options: ["A. Cyclobutane", "B. But‑1‑ene", "C. But‑2‑ene", "D. Butane"],
        answer: "D",
        explanation: "Butane is C₄H₁₀ – different formula, so not an isomer."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "How many total isomers (structural + stereochemical) exist for dichlorocyclopropane?",
        image: "",
        options: ["A. 2", "B. 3", "C. 4", "D. 5"],
        answer: "C",
        explanation: "1,1‑dichloro; cis‑1,2‑dichloro; trans‑1,2‑dichloro (enantiomeric pair) – total four."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which pair is an example of tautomerism?",
        image: "",
        options: ["A. CH₃COOH and HCOOCH₃", 
                  "B. CH₃COCH₃ and CH₂=C(OH)CH₃", 
                  "C. CH₃CH₂OH and CH₃OCH₃", 
                  "D. Cyclohexane and hex‑1‑ene"],
        answer: "B",
        explanation: "Propanone (keto) and prop‑1‑en‑2‑ol (enol) – classic proton‑shift equilibrium."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Geometrical isomerism is also called:",
        image: "",
        options: ["A. Cis‑trans isomerism", "B. Optical isomerism", "C. Position isomerism", "D. Chain isomerism"],
        answer: "A",
        explanation: "It is most commonly referred to as cis‑trans isomerism due to arrangement across double bonds/rings."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "A compound with two chiral centres has how many possible stereoisomers if no symmetry exists?",
        image: "",
        options: ["A. 2", "B. 3", "C. 4", "D. 8"],
        answer: "C",
        explanation: "2² = 4 – two enantiomeric pairs."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which ether shows metamerism?",
        image: "",
        options: ["A. CH₃OCH₃ and CH₃OCH₂CH₃", 
                  "B. CH₃CH₂OCH₂CH₃ and CH₃OCH₂CH₂CH₃", 
                  "C. CH₃OCH₂CH₂CH₃ and CH₃OCH(CH₃)₂", 
                  "D. All of the above"],
        answer: "B",
        explanation: "Both C₄H₁₀O with different alkyl groups on either side of oxygen – true metamerism."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which of these cannot show any form of isomerism?",
        image: "",
        options: ["A. CH₄", "B. C₂H₆O", "C. C₃H₇Cl", "D. C₄H₁₀"],
        answer: "A",
        explanation: "Methane has only one possible structure – no other arrangement possible."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which statement correctly distinguishes resonance from tautomerism?",
        image: "",
        options: ["A. Resonance involves moving atoms; tautomerism moves only electrons", 
                  "B. Resonance moves only electrons; tautomerism moves atoms and bonds", 
                  "C. Both involve moving atoms", 
                  "D. Neither involves any change"],
        answer: "B",
        explanation: "Resonance forms are just different electron arrangements of the SAME molecule; tautomers are different compounds in equilibrium."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "The number of structural isomers for C₅H₁₂ is:",
        image: "",
        options: ["A. 2", "B. 3", "C. 4", "D. 5"],
        answer: "B",
        explanation: "n‑pentane, 2‑methylbutane, 2,2‑dimethylpropane – three chain isomers."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which is a positional isomer of 1‑propanol?",
        image: "",
        options: ["A. Methoxyethane", "B. 2‑propanol", "C. Propanoic acid", "D. Propanal"],
        answer: "B",
        explanation: "Same formula C₃H₈O, same –OH group – only position changes from carbon‑1 to carbon‑2."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Optical isomerism is NOT shown by:",
        image: "",
        options: ["A. Lactic acid", "B. 2‑bromobutane", "C. 1‑bromobutane", "D. 2‑hydroxybutanedioic acid"],
        answer: "C",
        explanation: "Br is on terminal carbon – no chiral centre exists."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which is an example of functional group isomerism of C₃H₆O₂?",
        image: "",
        options: ["A. Propanoic acid and methyl ethanoate", 
                  "B. 1‑propanol and 2‑propanol", 
                  "C. Propane and cyclopropane", 
                  "D. Propanal and propanone"],
        answer: "A",
        explanation: "Carboxylic acid (–COOH) and ester (–COO–) – different functional groups."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which compound shows geometrical isomerism but NOT optical isomerism?",
        image: "",
        options: ["A. But‑2‑ene", "B. 2‑butanol", "C. Lactic acid", "D. 1,2‑dichloroethene"],
        answer: "A",
        explanation: "Has cis/trans forms but no chiral centre – shows geometrical only."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "The property of rotating plane‑polarized light is called:",
        image: "",
        options: ["A. Geometrical activity", "B. Optical activity", "C. Chemical activity", "D. Structural activity"],
        answer: "B",
        explanation: "This is the definition of optical activity – the basis of optical isomerism."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which of the following is a chiral molecule?",
        image: "",
        options: ["A. CH₃CH₂CH(CH₃)CH₂CH₃", 
                  "B. CH₃CH₂CH(CH₃)CH₂CH₂CH₃", 
                  "C. CH₃CH₂CH₃", 
                  "D. CH₃CH₂CH₂CH₃"],
        answer: "B",
        explanation: "Carbon‑3 in 3‑methylhexane has four different groups – chiral."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which is NOT a type of structural isomerism?",
        image: "",
        options: ["A. Metamerism", "B. Tautomerism", "C. Conformational isomerism", "D. Chain isomerism"],
        answer: "C",
        explanation: "Conformational isomers are stereoisomers arising from rotation, not structural differences."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which formula can show all three: chain, position and functional isomerism?",
        image: "",
        options: ["A. CₙH₂ₙ₊₁OH", "B. CₙH₂ₙ₊₂", "C. CₙH₂ₙ", "D. CₙH₂ₙO₂"],
        answer: "A",
        explanation: "Alcohols can show chain (different branching), position (–OH on different carbons), and functional (vs ethers)."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which pair are NOT isomers?",
        image: "",
        options: ["A. Ethanol and dimethyl ether", 
                  "B. Butane and 2‑methylpropane", 
                  "C. Ethane and ethene", 
                  "D. Cyclohexane and hex‑1‑ene"],
        answer: "C",
        explanation: "Ethane C₂H₆ and ethene C₂H₄ have different molecular formulas – not isomers."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "How many structural isomers exist for C₂H₆O?",
        image: "",
        options: ["A. 1", "B. 2", "C. 3", "D. 4"],
        answer: "B",
        explanation: "Ethanol (alcohol) and dimethyl ether (ether) – two functional isomers."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which is TRUE about metamers?",
        image: "",
        options: ["A. They have different functional groups", 
                  "B. They differ in alkyl groups attached to the same functional group", 
                  "C. They differ only in spatial arrangement", 
                  "D. They always contain nitrogen"],
        answer: "B",
        explanation: "Metamers share the same functional group; only the alkyl groups attached to it differ."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which compound shows cis‑trans isomerism?",
        image: "",
        options: ["A. CHCl=CHCl", "B. CH₂=CCl₂", "C. CH₂=CHCl", "D. CH₃CH=C(CH₃)₂"],
        answer: "A",
        explanation: "Each carbon of the double bond has H and Cl – different groups, so cis and trans exist."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "The total number of isomers for C₃H₈O is:",
        image: "",
        options: ["A. 2", "B. 3", "C. 4", "D. 5"],
        answer: "B",
        explanation: "Propan‑1‑ol, propan‑2‑ol (position isomers), and methoxyethane (functional isomer) – total three."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which of the following statements about isomerism is CORRECT?",
        image: "",
        options: ["A. All isomers have identical physical properties", 
                  "B. All isomers have the same molecular formula", 
                  "C. All isomers have the same structural formula", 
                  "D. Isomerism is only found in alkanes"],
        answer: "B",
        explanation: "The universal definition – isomers always share the same molecular formula."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which of the following is a pair of enantiomers?",
        image: "",
        options: ["A. cis‑2‑butene and trans‑2‑butene", 
                  "B. (+)‑lactic acid and (‑)‑lactic acid", 
                  "C. Ethanol and dimethyl ether", 
                  "D. Butane and 2‑methylpropane"],
        answer: "B",
        explanation: "They are non‑superimposable mirror images – the definition of enantiomers."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which is NOT a characteristic of stereoisomers?",
        image: "",
        options: ["A. Same molecular formula", 
                  "B. Same atom connectivity", 
                  "C. Different spatial arrangement", 
                  "D. Different functional groups"],
        answer: "D",
        explanation: "Different functional groups defines structural/functional isomerism, not stereoisomerism."
    },
    {
        topic: "Determination of Structures of Organic Compounds",
        question: "Which compound has the maximum number of structural isomers?",
        image: "",
        options: ["A. C₂H₅Cl", "B. C₃H₇Cl", "C. C₄H₉Cl", "D. C₅H₁₁Cl"],
        answer: "D",
        explanation: "More carbons = more possible arrangements; C₅H₁₁Cl has eight structural isomers."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "A chemical bond is best defined as:",
        image: "",
        options: ["A. Repulsive force between atoms", 
                  "B. Attractive force holding atoms or ions together", 
                  "C. Interaction only between valence electrons", 
                  "D. Force that always forms stable molecules"],
        answer: "B",
        explanation: "A chemical bond arises from electrostatic attraction that binds atoms/ions together, lowering the overall energy of the system."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Valence electrons are defined as electrons located in the:",
        image: "",
        options: ["A. Innermost principal shell", 
                  "B. Outermost occupied principal shell", 
                  "C. d-orbitals of any shell", 
                  "D. Nucleus of the atom"],
        answer: "B",
        explanation: "Valence electrons occupy the outermost shell; they are the only electrons involved in chemical bonding and reactions."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Carbon has an electron configuration of \\(1s^2 2s^2 2p^2\\). How many valence electrons does it have?",
        image: "",
        options: ["A. 2", "B. 4", "C. 6", "D. 12"],
        answer: "B",
        explanation: "Only electrons in the outermost shell (n=2: \\(2s^2 2p^2\\)) count – total 4 valence electrons."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "The octet rule states that an atom is most stable when its outermost shell contains:",
        image: "",
        options: ["A. 2 electrons", "B. 4 electrons", "C. 8 electrons", "D. 18 electrons"],
        answer: "C",
        explanation: "Atoms gain, lose, or share electrons to achieve a full outer shell of 8 electrons (noble gas configuration)."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "A covalent bond is formed by:",
        image: "",
        options: ["A. Complete transfer of electrons", 
                  "B. Equal or unequal sharing of electron pairs", 
                  "C. Attraction between opposite charges", 
                  "D. Overlap of nuclei"],
        answer: "B",
        explanation: "Covalent bonds form when atoms share one or more pairs of valence electrons to satisfy the octet rule."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "A non‑polar covalent bond forms when:",
        image: "",
        options: ["A. Electronegativity difference is very large", 
                  "B. Electronegativity difference is zero or negligible", 
                  "C. One atom completely transfers electrons", 
                  "D. Atoms are of different elements"],
        answer: "B",
        explanation: "Identical atoms have equal electronegativity, so electron density is shared equally (EN difference = 0)."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "A polar covalent bond forms when:",
        image: "",
        options: ["A. Two identical atoms share electrons", 
                  "B. Electrons are shared unequally due to electronegativity difference", 
                  "C. Electrons are fully transferred", 
                  "D. No electronegativity difference exists"],
        answer: "B",
        explanation: "Different atoms have different electronegativity – the more electronegative atom pulls shared electrons closer, creating partial charges."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Electronegativity is defined as the ability of an atom to:",
        image: "",
        options: ["A. Donate valence electrons", 
                  "B. Attract shared electron pairs toward itself in a bond", 
                  "C. Form ionic bonds only", 
                  "D. Lose electrons easily"],
        answer: "B",
        explanation: "Linus Pauling defined electronegativity as the relative attraction an atom exerts on bonding electrons."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "How many valence electrons are present in a phosphorus atom (atomic number 15)?",
        image: "",
        options: ["A. 4", "B. 5", "C. 6", "D. 10"],
        answer: "B",
        explanation: "Configuration: \\(1s^2 2s^2 2p^6 3s^2 3p^3\\); outermost shell (n=3) has 5 electrons."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Which represents the correct Lewis dot structure for lithium?",
        image: "",
        options: ["A. \\( \\text{Li} \\cdot \\)", 
                  "B. \\( \\cdot \\text{Li} \\cdot \\)", 
                  "C. \\( : \\text{Li} : \\)", 
                  "D. \\( \\cdot \\cdot \\text{Li} \\cdot \\cdot \\)"],
        answer: "A",
        explanation: "Lithium has 1 valence electron – only one dot is drawn beside the symbol."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "A bonding pair of electrons is defined as valence electrons that:",
        image: "",
        options: ["A. Remain on one atom and do not bond", 
                  "B. Are shared between two atoms in a covalent bond", 
                  "C. Are lost during bond formation", 
                  "D. Are gained during bond formation"],
        answer: "B",
        explanation: "Bonding pairs are the electrons that connect atoms; they can form single, double, or triple bonds."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Lone pairs (non‑bonding pairs) are valence electrons that:",
        image: "",
        options: ["A. Form covalent bonds", 
                  "B. Are not involved in bonding and remain on one atom", 
                  "C. Are always unpaired", 
                  "D. Are found only in ions"],
        answer: "B",
        explanation: "Lone pairs belong exclusively to one atom and do not participate in bonding, though they affect shape and reactivity."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "A free radical is defined as a species that contains:",
        image: "",
        options: ["A. No valence electrons", 
                  "B. One or more unpaired electrons", 
                  "C. Only paired electrons", 
                  "D. A full octet of electrons"],
        answer: "B",
        explanation: "Radicals have an odd number of electrons, leaving at least one unpaired electron – making them highly reactive."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "How many lone pairs of electrons are present on the central phosphorus atom in \\( \\text{PCl}_3 \\)?",
        image: "",
        options: ["A. 0", "B. 1", "C. 2", "D. 3"],
        answer: "B",
        explanation: "P has 5 valence electrons; 3 form bonds with Cl atoms, leaving 2 electrons as **one lone pair**."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "The Lewis symbol for chlorine contains how many dots?",
        image: "",
        options: ["A. 5", "B. 6", "C. 7", "D. 17"],
        answer: "C",
        explanation: "Chlorine (Group 17) has 7 valence electrons – 7 dots total in its Lewis structure."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "The first step in drawing a Lewis structure for a polyatomic molecule is to:",
        image: "",
        options: ["A. Form multiple bonds immediately", 
                  "B. Calculate total number of valence electrons", 
                  "C. Assign formal charges", 
                  "D. Determine molecular shape"],
        answer: "B",
        explanation: "You must first sum all valence electrons from every atom, adjusting for charge on ions."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "When drawing Lewis structures, after forming single bonds, remaining electrons are first used to:",
        image: "",
        options: ["A. Complete the octet of the central atom", 
                  "B. Complete the octet of terminal atoms", 
                  "C. Form double bonds immediately", 
                  "D. Calculate formal charges"],
        answer: "B",
        explanation: "Terminal atoms always get their full octet first; any leftover electrons go to the central atom."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "If terminal atoms have full octets but the central atom does not, you should:",
        image: "",
        options: ["A. Add more electrons to the molecule", 
                  "B. Move lone pairs from terminal atoms to form multiple bonds", 
                  "C. Leave the structure incomplete", 
                  "D. Change the molecular formula"],
        answer: "B",
        explanation: "Convert lone pairs on adjacent atoms into double or triple bonds to satisfy the central atom’s octet."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "The formula for formal charge on an atom is:",
        image: "",
        options: ["A. Valence electrons – bonding electrons", 
                  "B. Valence electrons – lone electrons – ½(bonding electrons)", 
                  "C. Total electrons – valence electrons", 
                  "D. Bonding electrons – lone electrons"],
        answer: "B",
        explanation: "Formal charge = \\( \\text{VE}_{\\text{free atom}} - \\text{lone pair e}^- - \\frac{1}{2} \\times \\text{bonding e}^- \\)."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "In calculating formal charge, a double bond counts as how many bonding pairs?",
        image: "",
        options: ["A. 1", "B. 2", "C. 3", "D. 4"],
        answer: "B",
        explanation: "Each double bond shares 4 electrons – equivalent to 2 bonding pairs; triple bonds count as 3."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "For methylamine \\( \\text{CH}_3\\text{NH}_2 \\), the formal charge on nitrogen is:",
        image: "",
        options: ["A. +1", "B. -1", "C. 0", "D. +2"],
        answer: "C",
        explanation: "N has 5 valence e⁻; 3 bonds (6 e⁻ → 3 shared) + 1 lone pair (2 e⁻): \\(5 - 2 - 3 = 0\\)."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "The most stable Lewis structure is the one with:",
        image: "",
        options: ["A. Maximum formal charges", 
                  "B. Formal charges as small as possible", 
                  "C. Negative formal charge on less electronegative atoms", 
                  "D. Positive formal charge on more electronegative atoms"],
        answer: "B",
        explanation: "Stability increases when formal charges are minimized; negative charge prefers more electronegative atoms."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "VSEPR theory is primarily used to predict:",
        image: "",
        options: ["A. Bond polarity", 
                  "B. Molecular geometry/shape", 
                  "C. Formal charge values", 
                  "D. Type of hybridization"],
        answer: "B",
        explanation: "Valence Shell Electron Pair Repulsion theory predicts 3D shape by minimizing electron‑pair repulsion."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "The core principle of VSEPR theory is that:",
        image: "",
        options: ["A. Bonding pairs attract each other", 
                  "B. Electron pairs repel each other and arrange as far apart as possible", 
                  "C. Lone pairs do not affect shape", 
                  "D. Multiple bonds have no volume"],
        answer: "B",
        explanation: "All electron groups (bonding or lone) repel; geometry is determined by maximizing their separation."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "A central atom with 2 electron groups adopts which geometry?",
        image: "",
        options: ["A. Trigonal planar", "B. Linear", "C. Tetrahedral", "D. Octahedral"],
        answer: "B",
        explanation: "Two groups arrange at 180° – linear geometry."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "A central atom with 3 electron groups adopts which geometry?",
        image: "",
        options: ["A. Linear", "B. Trigonal planar", "C. Tetrahedral", "D. Trigonal bipyramidal"],
        answer: "B",
        explanation: "Three groups spread at 120° in one plane – trigonal planar."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "A central atom with 4 electron groups adopts which geometry?",
        image: "",
        options: ["A. Trigonal planar", "B. Tetrahedral", "C. Linear", "D. Octahedral"],
        answer: "B",
        explanation: "Four groups point to corners of a tetrahedron (109.5° angles)."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "A central atom with 5 electron groups adopts which geometry?",
        image: "",
        options: ["A. Tetrahedral", "B. Trigonal bipyramidal", "C. Octahedral", "D. Square planar"],
        answer: "B",
        explanation: "Five groups: three equatorial, two axial – trigonal bipyramidal."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "A central atom with 6 electron groups adopts which geometry?",
        image: "",
        options: ["A. Trigonal bipyramidal", "B. Octahedral", "C. Tetrahedral", "D. Linear"],
        answer: "B",
        explanation: "Six groups at 90° and 180° – octahedral geometry."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "For VSEPR purposes, a double bond is treated as:",
        image: "",
        options: ["A. Two separate electron groups", 
                  "B. One single electron group", 
                  "C. No electron group", 
                  "D. Three electron groups"],
        answer: "B",
        explanation: "Multiple bonds occupy one region of space; they count as **one electron group**."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Carbon tetrachloride \\( \\text{CCl}_4 \\) has which molecular shape?",
        image: "",
        options: ["A. Trigonal planar", "B. Bent", "C. Tetrahedral", "D. Linear"],
        answer: "C",
        explanation: "Central C has 4 bonding pairs, no lone pairs – perfect tetrahedral geometry."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Hybridization is best defined as the:",
        image: "",
        options: ["A. Mixing of atomic orbitals to form new equivalent orbitals", 
                  "B. Transfer of electrons between atoms", 
                  "C. Formation of ionic bonds", 
                  "D. Overlap of nuclei"],
        answer: "A",
        explanation: "Orbitals combine to make identical hybrid orbitals with defined shape and orientation for bonding."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Which is NOT a condition for hybridization?",
        image: "",
        options: ["A. Only valence orbitals are involved", 
                  "B. Orbital energy difference must be small", 
                  "C. Orbitals must be fully filled only", 
                  "D. Number of hybrid orbitals equals number of original orbitals"],
        answer: "C",
        explanation: "Hybridization can use filled, half‑filled, or even empty valence orbitals."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Which set of orbitals forms \\(sp^3\\) hybrid orbitals?",
        image: "",
        options: ["A. One s + one p", "B. One s + two p", "C. One s + three p", "D. Two s + two p"],
        answer: "C",
        explanation: "One s + three p orbitals mix to make four equivalent \\(sp^3\\) orbitals."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Which set of orbitals forms \\(sp^2\\) hybrid orbitals?",
        image: "",
        options: ["A. 1s + 1p", "B. 1s + 2p", "C. 1s + 3p", "D. 2s + 1p"],
        answer: "B",
        explanation: "One s + two p orbitals make three equivalent \\(sp^2\\) orbitals – common in alkenes."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Which set of orbitals forms \\(sp\\) hybrid orbitals?",
        image: "",
        options: ["A. 1s + 1p", "B. 1s + 2p", "C. 1s + 3p", "D. 2s + 3p"],
        answer: "A",
        explanation: "One s + one p orbital mix to make two \\(sp\\) orbitals – found in alkynes."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "How many hybrid orbitals are produced from 1 s + 3 p orbitals?",
        image: "",
        options: ["A. 2", "B. 3", "C. 4", "D. 5"],
        answer: "C",
        explanation: "Number of hybrid orbitals = number of atomic orbitals combined → 4 total."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Sigma (\\( \\sigma \\)) bonds form from:",
        image: "",
        options: ["A. Side‑by‑side overlap of p‑orbitals", 
                  "B. Head‑on overlap along the internuclear axis", 
                  "C. Overlap of nuclei", 
                  "D. Only s‑orbitals"],
        answer: "B",
        explanation: "Sigma bonds involve direct head‑to‑head overlap along the line connecting the two nuclei."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Pi (\\( \\pi \\)) bonds form from:",
        image: "",
        options: ["A. Head‑on overlap of s‑orbitals", 
                  "B. Sideways/lateral overlap of p‑orbitals", 
                  "C. Overlap of hybrid orbitals", 
                  "D. Electron transfer"],
        answer: "B",
        explanation: "Pi bonds form when p‑orbitals overlap sideways above and below the bond axis."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "In ethyne (acetylene), the carbon atoms use which hybridization for the C–C sigma bond?",
        image: "",
        options: ["A. \\(sp^3 - sp^3\\)", "B. \\(sp^2 - sp^2\\)", "C. \\(sp^3 - sp^2\\)", "D. \\(sp - sp\\)"],
        answer: "D",
        explanation: "Ethyne carbons are sp‑hybridized; sigma bond forms from overlap of sp orbitals."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "When carbon undergoes hybridization, electrons move from the ground state to a higher energy:",
        image: "",
        options: ["A. Ionic state", "B. Excited state", "C. Nuclear state", "D. Valence state"],
        answer: "B",
        explanation: "Promoting a 2s electron to an empty 2p orbital creates the excited state needed for mixing."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Which hybridization is found in alkanes like methane?",
        image: "",
        options: ["A. \\(sp\\)", "B. \\(sp^2\\)", "C. \\(sp^3\\)", "D. \\(sp^3d\\)"],
        answer: "C",
        explanation: "Alkanes have four single bonds → tetrahedral → \\(sp^3\\) hybridization."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Which hybridization is found in alkenes like ethene?",
        image: "",
        options: ["A. \\(sp\\)", "B. \\(sp^2\\)", "C. \\(sp^3\\)", "D. \\(sp^3d\\)"],
        answer: "B",
        explanation: "Alkenes have one double bond → trigonal planar → \\(sp^2\\) hybridization."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Which hybridization is found in alkynes like ethyne?",
        image: "",
        options: ["A. \\(sp\\)", "B. \\(sp^2\\)", "C. \\(sp^3\\)", "D. \\(sp^3d\\)"],
        answer: "A",
        explanation: "Alkynes have one triple bond → linear → \\(sp\\) hybridization."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Which bond is stronger: sigma or pi?",
        image: "",
        options: ["A. Pi bond", "B. Sigma bond", "C. Equal strength", "D. Depends only on atoms"],
        answer: "B",
        explanation: "Sigma bonds have greater overlap and are much stronger; pi bonds are weaker and more reactive."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "A single covalent bond consists of:",
        image: "",
        options: ["A. One pi bond", "B. One sigma bond", "C. One sigma + one pi", "D. Two pi bonds"],
        answer: "B",
        explanation: "All single bonds are sigma bonds only."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "A double covalent bond consists of:",
        image: "",
        options: ["A. Two sigma bonds", "B. One sigma + one pi bond", "C. Two pi bonds", "D. One pi bond only"],
        answer: "B",
        explanation: "Double bond = 1 sigma + 1 pi bond."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "A triple covalent bond consists of:",
        image: "",
        options: ["A. Three sigma bonds", "B. One sigma + two pi bonds", "C. Three pi bonds", "D. Two sigma + one pi"],
        answer: "B",
        explanation: "Triple bond = 1 sigma + 2 pi bonds."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Lone pairs exert ________ repulsion compared to bonding pairs:",
        image: "",
        options: ["A. Weaker", "B. Equal", "C. Stronger", "D. No"],
        answer: "C",
        explanation: "Lone pairs occupy more space and repel more strongly than bonding pairs."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Which is the correct order of repulsion strength?",
        image: "",
        options: ["A. Bonding‑bonding > Lone‑bond > Lone‑lone", 
                  "B. Lone‑lone > Lone‑bond > Bonding‑bonding", 
                  "C. All equal", 
                  "D. Lone‑bond > Lone‑lone > Bonding‑bonding"],
        answer: "B",
        explanation: "Lone pairs repel most strongly, then lone‑bond, then bonding‑bonding pairs."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "A molecule with 3 bonding pairs + 1 lone pair has which shape?",
        image: "",
        options: ["A. Trigonal planar", "B. Trigonal pyramidal", "C. Tetrahedral", "D. Bent"],
        answer: "B",
        explanation: "Electron geometry tetrahedral; lone pair distorts shape to trigonal pyramidal (e.g., \\( \\text{NH}_3 \\))."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "A molecule with 2 bonding pairs + 2 lone pairs has which shape?",
        image: "",
        options: ["A. Linear", "B. Bent/V‑shaped", "C. Tetrahedral", "D. Trigonal planar"],
        answer: "B",
        explanation: "Electron geometry tetrahedral; two lone pairs give bent shape (e.g., \\( \\text{H}_2\\text{O} \\))."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Which statement about formal charge is TRUE?",
        image: "",
        options: ["A. It represents actual charge separation in the molecule", 
                  "B. It is a bookkeeping tool for comparing Lewis structures", 
                  "C. It equals oxidation number", 
                  "D. It always equals zero"],
        answer: "B",
        explanation: "Formal charge is an accounting method; it does not always reflect real partial charges."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "The sum of formal charges in a neutral molecule must equal:",
        image: "",
        options: ["A. +1", "B. -1", "C. 0", "D. Total valence electrons"],
        answer: "C",
        explanation: "Neutral molecules have net charge zero; sum of formal charges = overall charge."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "The sum of formal charges in a polyatomic ion must equal:",
        image: "",
        options: ["A. 0", "B. The charge of the ion", "C. +1", "D. -1"],
        answer: "B",
        explanation: "Total formal charge always matches the actual ionic charge."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "In a stable Lewis structure, negative formal charge usually resides on:",
        image: "",
        options: ["A. The least electronegative atom", 
                  "B. The most electronegative atom", 
                  "C. Hydrogen always", 
                  "D. Carbon always"],
        answer: "B",
        explanation: "More electronegative atoms better accommodate negative charge."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Which carbon orbital configuration allows carbon to form four equivalent bonds?",
        image: "",
        options: ["A. Ground state only", 
                  "B. Excited state + hybridization", 
                  "C. Unhybridized p orbitals only", 
                  "D. Unhybridized s orbitals only"],
        answer: "B",
        explanation: "Promotion to excited state plus hybridization creates four identical orbitals."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Hybrid orbitals have:",
        image: "",
        options: ["A. Different energies and shapes", 
                  "B. Equal energy and identical shape", 
                  "C. Higher energy than any atomic orbital", 
                  "D. Lower energy than all atomic orbitals"],
        answer: "B",
        explanation: "Hybridization produces orbitals that are identical in energy and shape."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Which overlap produces the strongest covalent bond?",
        image: "",
        options: ["A. Sideways p‑p overlap", 
                  "B. Head‑on hybrid‑hybrid overlap", 
                  "C. Sideways s‑p overlap", 
                  "D. Head‑on s‑s overlap"],
        answer: "B",
        explanation: "Greater effective overlap from hybrid orbitals forms stronger sigma bonds."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Which molecule contains both sigma and pi bonds?",
        image: "",
        options: ["A. \\( \\text{CH}_4 \\)", "B. \\( \\text{C}_2\\text{H}_4 \\)", "C. \\( \\text{C}_2\\text{H}_6 \\)", "D. \\( \\text{NH}_3 \\)"],
        answer: "B",
        explanation: "Ethene has one double bond: 1 sigma + 1 pi; all others have only sigma bonds."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "How many sigma and pi bonds are present in ethyne \\( \\text{C}_2\\text{H}_2 \\)?",
        image: "",
        options: ["A. 3 sigma, 2 pi", "B. 2 sigma, 3 pi", "C. 4 sigma, 1 pi", "D. 5 sigma, 0 pi"],
        answer: "A",
        explanation: "Two C–H sigma + one C–C sigma = 3 sigma; two pi bonds from triple bond."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Which bond cannot rotate freely?",
        image: "",
        options: ["A. Single sigma bond", "B. Pi bond", "C. Ionic bond", "D. Metallic bond"],
        answer: "B",
        explanation: "Pi bond overlap is lateral; rotation would break the overlap – hence restricted rotation."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Which Lewis structure rule is correctly stated?",
        image: "",
        options: ["A. Hydrogen always needs 8 electrons", 
                  "B. Period 2 elements rarely exceed 8 valence electrons", 
                  "C. All atoms must have exactly 8 electrons", 
                  "D. Noble gases always form bonds"],
        answer: "B",
        explanation: "Period 2 elements (C, N, O, F) cannot expand octet; they strictly follow 8‑electron rule."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Which element can have an expanded octet in Lewis structures?",
        image: "",
        options: ["A. Carbon", "B. Nitrogen", "C. Oxygen", "D. Phosphorus"],
        answer: "D",
        explanation: "Elements from Period 3 onward can use d‑orbitals to hold more than 8 electrons."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "The Lewis structure for \\( \\text{O}_2 \\) contains a:",
        image: "",
        options: ["A. Single bond only", "B. Double bond", "C. Triple bond", "D. No bonds"],
        answer: "B",
        explanation: "Two oxygen atoms share two pairs of electrons in a double bond."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "The Lewis structure for \\( \\text{N}_2 \\) contains a:",
        image: "",
        options: ["A. Single bond", "B. Double bond", "C. Triple bond", "D. Ionic bond"],
        answer: "C",
        explanation: "Nitrogen shares three pairs to complete octet – triple bond."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Which bond is most polar?",
        image: "",
        options: ["A. C–H", "B. N–H", "C. O–H", "D. F–H"],
        answer: "D",
        explanation: "Fluorine is most electronegative; largest EN difference → most polar bond."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "A bond with electronegativity difference of 0.5 is classified as:",
        image: "",
        options: ["A. Non‑polar covalent", "B. Polar covalent", "C. Ionic", "D. Metallic"],
        answer: "B",
        explanation: "0.0–0.4 = non‑polar; 0.5–1.7 = polar covalent; >1.7 = mostly ionic."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Which molecule is non‑polar despite containing polar bonds?",
        image: "",
        options: ["A. \\( \\text{H}_2\\text{O} \\)", "B. \\( \\text{CCl}_4 \\)", "C. \\( \\text{NH}_3 \\)", "D. \\( \\text{HCl} \\)"],
        answer: "B",
        explanation: "Symmetrical tetrahedral shape cancels individual bond dipoles → net dipole zero."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Dipole moment measures:",
        image: "",
        options: ["A. Bond strength", 
                  "B. Magnitude of charge separation in a molecule", 
                  "C. Electronegativity", 
                  "D. Bond length"],
        answer: "B",
        explanation: "It quantifies the overall polarity of a bond or molecule."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "How many lone pairs are present on oxygen in \\( \\text{H}_2\\text{O} \\)?",
        image: "",
        options: ["A. 0", "B. 1", "C. 2", "D. 3"],
        answer: "C",
        explanation: "O has 6 valence e⁻; 2 used in bonding → 4 e⁻ = 2 lone pairs."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Which statement about \\(sp^3\\) hybridization is FALSE?",
        image: "",
        options: ["A. Forms four equivalent orbitals", 
                  "B. Gives tetrahedral geometry", 
                  "C. Contains one s + three p orbitals", 
                  "D. Always forms double bonds"],
        answer: "D",
        explanation: "\\(sp^3\\) hybridized atoms form only single sigma bonds – no pi bonds."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "The bond angle in an \\(sp^2\\) hybridized system is approximately:",
        image: "",
        options: ["A. 109.5°", "B. 120°", "C. 180°", "D. 90°"],
        answer: "B",
        explanation: "Trigonal planar geometry → 120° between groups."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "The bond angle in an \\(sp\\) hybridized system is:",
        image: "",
        options: ["A. 109.5°", "B. 120°", "C. 180°", "D. 90°"],
        answer: "C",
        explanation: "Linear geometry → 180° bond angle."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Which molecule shows deviation from ideal bond angles due to lone‑pair repulsion?",
        image: "",
        options: ["A. \\( \\text{CH}_4 \\)", "B. \\( \\text{NH}_3 \\)", "C. \\( \\text{BF}_3 \\)", "D. \\( \\text{BeCl}_2 \\)"],
        answer: "B",
        explanation: "Lone pair on N compresses H–N–H angles from 109.5° to ~107°."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Resonance structures differ only in:",
        image: "",
        options: ["A. Position of atoms", "B. Position of electrons", "C. Molecular formula", "D. Number of bonds"],
        answer: "B",
        explanation: "Atoms stay fixed; only electrons (pi bonds and lone pairs) are rearranged."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Actual molecule with resonance is a:",
        image: "",
        options: ["A. Rapidly shifting mixture", 
                  "B. Hybrid average of all resonance forms", 
                  "C. One single form only", 
                  "D. Different compound"],
        answer: "B",
        explanation: "The true structure is an intermediate hybrid – not flipping between forms."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Which cannot be represented by resonance structures?",
        image: "",
        options: ["A. Benzene", "B. Ozone", "C. Ethene", "D. Carbonate ion"],
        answer: "C",
        explanation: "Ethene has only one valid Lewis structure; no delocalization possible."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "How many resonance structures exist for the carbonate ion \\( \\text{CO}_3^{2-} \\)?",
        image: "",
        options: ["A. 1", "B. 2", "C. 3", "D. 4"],
        answer: "C",
        explanation: "Three equivalent structures, with double bond on each oxygen in turn."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Which best describes the relationship between bond length and bond order?",
        image: "",
        options: ["A. Higher bond order = longer bond", 
                  "B. Higher bond order = shorter bond", 
                  "C. No relationship", 
                  "D. Higher bond order = always weaker bond"],
        answer: "B",
        explanation: "More shared electrons pull atoms closer – bond shortens and strengthens."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Which C–C bond is shortest?",
        image: "",
        options: ["A. Single bond", "B. Double bond", "C. Triple bond", "D. All equal"],
        answer: "C",
        explanation: "Triple bond has highest bond order (3) → shortest length."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Which C–C bond is strongest?",
        image: "",
        options: ["A. Single bond", "B. Double bond", "C. Triple bond", "D. All equal"],
        answer: "C",
        explanation: "Higher bond order = greater bond energy = stronger bond."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "In VSEPR, which has the largest effect on bond angles?",
        image: "",
        options: ["A. Bonding pairs", "B. Lone pairs", "C. Single bonds", "D. Sigma bonds"],
        answer: "B",
        explanation: "Lone pairs occupy more space and compress bond angles more than any bonding pair."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Which molecule has a bent shape?",
        image: "",
        options: ["A. \\( \\text{CO}_2 \\)", "B. \\( \\text{SO}_2 \\)", "C. \\( \\text{BeCl}_2 \\)", "D. \\( \\text{BF}_3 \\)"],
        answer: "B",
        explanation: "S has 3 electron groups (2 bonding + 1 lone) → bent geometry."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "The formal charge on oxygen in \\( \\text{OH}^- \\) is:",
        image: "",
        options: ["A. -1", "B. 0", "C. +1", "D. -2"],
        answer: "A",
        explanation: "O: 6 valence – 6 lone – 1 bond = -1; matches ion charge."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Which atom can violate the octet rule by having less than 8 electrons?",
        image: "",
        options: ["A. Carbon", "B. Nitrogen", "C. Boron", "D. Oxygen"],
        answer: "C",
        explanation: "Boron often forms stable compounds with only 6 valence electrons (incomplete octet)."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Hybridization explains why carbon forms four bonds in a:",
        image: "",
        options: ["A. Planar square arrangement", 
                  "B. Tetrahedral arrangement", 
                  "C. Linear arrangement", 
                  "D. Trigonal planar arrangement"],
        answer: "B",
        explanation: "Four equivalent \\(sp^3\\) orbitals point to tetrahedron corners."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Which statement correctly compares sigma and pi bonds?",
        image: "",
        options: ["A. Pi bonds allow free rotation; sigma bonds do not", 
                  "B. Sigma bonds allow free rotation; pi bonds do not", 
                  "C. Both allow free rotation", 
                  "D. Neither allows rotation"],
        answer: "B",
        explanation: "Head‑on sigma overlap allows rotation; sideways pi overlap does not."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "The hybridization of carbon in formaldehyde \\( \\text{H}_2\\text{C}=\\text{O} \\) is:",
        image: "",
        options: ["A. \\(sp\\)", "B. \\(sp^2\\)", "C. \\(sp^3\\)", "D. \\(sp^3d\\)"],
        answer: "B",
        explanation: "Three sigma bonds + one pi bond → trigonal planar → \\(sp^2\\)."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Which of the following is NOT a valid Lewis structure?",
        image: "",
        options: ["A. Carbon with 4 bonds", 
                  "B. Hydrogen with 2 bonds", 
                  "C. Oxygen with 2 bonds + 2 lone pairs", 
                  "D. Nitrogen with 3 bonds + 1 lone pair"],
        answer: "B",
        explanation: "Hydrogen can only hold 2 electrons – maximum one bond."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "The electron geometry and molecular geometry of \\( \\text{CO}_2 \\) are respectively:",
        image: "",
        options: ["A. Linear; bent", "B. Linear; linear", "C. Trigonal planar; linear", "D. Tetrahedral; bent"],
        answer: "B",
        explanation: "Two double bonds, no lone pairs – electron and molecular geometry both linear."
    },
    {
        topic: "Electronic Theory in Organic Chemistry",
        question: "Which concept combines both orbital mixing and electron‑pair repulsion?",
        image: "",
        options: ["A. Octet rule", "B. VSEPR + Hybridization", "C. Electronegativity", "D. Formal charge"],
        answer: "B",
        explanation: "VSEPR predicts shape; hybridization explains the orbitals that produce that shape."
    },
    {
        topic: "Hydrocarbons",
        question: "A hydrocarbon is best defined as a compound containing:",
        image: "",
        options: ["A. Carbon, hydrogen, and oxygen only", 
                  "B. Carbon and hydrogen only", 
                  "C. Carbon, hydrogen, and nitrogen only", 
                  "D. Any element combined with carbon"],
        answer: "B",
        explanation: "By definition, hydrocarbons contain only carbon and hydrogen atoms; all other elements are excluded."
    },
    {
        topic: "Hydrocarbons",
        question: "Aliphatic compounds are another name for:",
        image: "",
        options: ["A. Acyclic compounds", 
                  "B. Alicyclic compounds", 
                  "C. Ring compounds only", 
                  "D. Closed‑chain aromatic compounds"],
        answer: "B",
        explanation: "Aliphatic = alicyclic; they include open‑chain and non‑aromatic cyclic hydrocarbons, distinct from aromatics."
    },
    {
        topic: "Hydrocarbons",
        question: "The ability of carbon atoms to bond to themselves and form long chains is called:",
        image: "",
        options: ["A. Hybridization", "B. Catenation", "C. Cracking", "D. Isomerism"],
        answer: "B",
        explanation: "Catenation is the unique ability of carbon to form stable bonds with other carbon atoms, creating chains and rings."
    },
    {
        topic: "Hydrocarbons",
        question: "Cracking is defined as the process of:",
        image: "",
        options: ["A. Forming long chains from small molecules", 
                  "B. Breaking heavy organic molecules into lighter smaller molecules", 
                  "C. Converting alkanes to aromatics", 
                  "D. Adding hydrogen to unsaturated compounds"],
        answer: "B",
        explanation: "Cracking breaks large hydrocarbon molecules into smaller, more useful ones, commonly used in petroleum refining."
    },
    {
        topic: "Hydrocarbons",
        question: "Saturated hydrocarbons contain only:",
        image: "",
        options: ["A. Carbon‑carbon single bonds", 
                  "B. Carbon‑carbon double bonds", 
                  "C. Carbon‑carbon triple bonds", 
                  "D. Delocalized pi bonds"],
        answer: "A",
        explanation: "Saturated hydrocarbons have every possible valency filled with single bonds – no double or triple bonds exist."
    },
    {
        topic: "Hydrocarbons",
        question: "Alkanes have which general molecular formula?",
        image: "",
        options: ["A. \\( C_nH_{2n} \\)", "B. \\( C_nH_{2n+2} \\)", "C. \\( C_nH_{2n-2} \\)", "D. \\( C_nH_n \\)"],
        answer: "B",
        explanation: "Open‑chain saturated alkanes follow \\( C_nH_{2n+2} \\); each added carbon adds two hydrogen atoms."
    },
    {
        topic: "Hydrocarbons",
        question: "Carbon atoms in alkanes have which hybridization?",
        image: "",
        options: ["A. \\(sp\\)", "B. \\(sp^2\\)", "C. \\(sp^3\\)", "D. \\(sp^3d\\)"],
        answer: "C",
        explanation: "All carbons in alkanes form four single sigma bonds, requiring tetrahedral \\(sp^3\\) hybridization."
    },
    {
        topic: "Hydrocarbons",
        question: "For a saturated cyclic hydrocarbon with \\(r\\) rings, the general formula is:",
        image: "",
        options: ["A. \\( C_nH_{2n+2-2r} \\)", "B. \\( C_nH_{2n+2} \\)", "C. \\( C_nH_{2n-2r} \\)", "D. \\( C_nH_{2n} \\)"],
        answer: "A",
        explanation: "Each ring removes two hydrogen atoms compared to the open‑chain alkane formula."
    },
    {
        topic: "Hydrocarbons",
        question: "As the carbon chain length of an alkane increases, its boiling point:",
        image: "",
        options: ["A. Decreases", "B. Increases", "C. Remains unchanged", "D. Becomes zero"],
        answer: "B",
        explanation: "Longer chains have greater molecular mass and stronger London dispersion forces, requiring more energy to separate molecules."
    },
    {
        topic: "Hydrocarbons",
        question: "At room temperature, alkanes with 5 to 17 carbon atoms exist as:",
        image: "",
        options: ["A. Gases", "B. Liquids", "C. Solids", "D. Plasma"],
        answer: "B",
        explanation: "Methane to butane (1–4 C) are gases; pentane to heptadecane (5–17 C) are liquids; longer chains are solids."
    },
    {
        topic: "Hydrocarbons",
        question: "Compared to straight‑chain alkanes of the same molecular formula, branched‑chain alkanes have:",
        image: "",
        options: ["A. Higher boiling points", 
                  "B. Lower boiling points", 
                  "C. Identical boiling points", 
                  "D. Infinite boiling points"],
        answer: "B",
        explanation: "Branching reduces surface area available for intermolecular attraction, lowering boiling and melting points."
    },
    {
        topic: "Hydrocarbons",
        question: "Chain isomerism in alkanes arises due to:",
        image: "",
        options: ["A. Different functional groups", 
                  "B. Different arrangement of the carbon skeleton", 
                  "C. Different position of double bonds", 
                  "D. Different molecular formula"],
        answer: "B",
        explanation: "Same formula, only difference is how carbons are connected – straight vs branched chains."
    },
    {
        topic: "Hydrocarbons",
        question: "Cycloalkanes differ from alkanes because they:",
        image: "",
        options: ["A. Contain double bonds", 
                  "B. Form a ring structure", 
                  "C. Are unsaturated", 
                  "D. Have general formula \\( C_nH_{2n+2} \\)"],
        answer: "B",
        explanation: "Cycloalkanes are saturated but form closed rings, so formula becomes \\( C_nH_{2n} \\) for monocyclic compounds."
    },
    {
        topic: "Hydrocarbons",
        question: "Cyclopropane has the highest ring strain because its C–C–C bond angle is:",
        image: "",
        options: ["A. 109.5°", "B. 120°", "C. 60°", "D. 180°"],
        answer: "C",
        explanation: "The ideal tetrahedral angle is 109.5°; cyclopropane is forced to 60°, creating massive angle strain and high reactivity."
    },
    {
        topic: "Hydrocarbons",
        question: "Which cycloalkane is most reactive?",
        image: "",
        options: ["A. Cyclopropane", "B. Cyclobutane", "C. Cyclopentane", "D. Cyclohexane"],
        answer: "A",
        explanation: "Extreme ring strain makes cyclopropane far more reactive than larger, more stable cycloalkanes."
    },
    {
        topic: "Hydrocarbons",
        question: "Cycloalkanes have higher boiling points than equivalent open‑chain alkanes because:",
        image: "",
        options: ["A. They are more polar", 
                  "B. More compact shape improves intermolecular attraction", 
                  "C. They have stronger bonds", 
                  "D. They contain double bonds"],
        answer: "B",
        explanation: "The cyclic structure packs more tightly, increasing van der Waals forces and raising boiling/melting points."
    },
    {
        topic: "Hydrocarbons",
        question: "Hydrocarbons are non‑polar because:",
        image: "",
        options: ["A. C and H have very similar electronegativity", 
                  "B. They contain only single bonds", 
                  "C. They are cyclic", 
                  "D. They burn completely"],
        answer: "A",
        explanation: "Electronegativity difference between C and H is almost zero, so bonds have no permanent dipole."
    },
    {
        topic: "Hydrocarbons",
        question: "Cycloalkanes are insoluble in water because:",
        image: "",
        options: ["A. They are polar", 
                  "B. They are non‑polar and water is polar", 
                  "C. They have high density", 
                  "D. They burn easily"],
        answer: "B",
        explanation: "‘Like dissolves like’ – non‑polar hydrocarbons cannot interact with polar water molecules."
    },
    {
        topic: "Hydrocarbons",
        question: "Cyclopropane is widely used in medicine as:",
        image: "",
        options: ["A. Antibiotic", "B. Anaesthetic agent", "C. Painkiller", "D. Antiseptic"],
        answer: "B",
        explanation: "Cyclopropane was historically used as an effective inhalation anaesthetic."
    },
    {
        topic: "Hydrocarbons",
        question: "Methane is primarily used as:",
        image: "",
        options: ["A. Solvent", "B. Fuel", "C. Refrigerant", "D. Anaesthetic"],
        answer: "B",
        explanation: "Methane (natural gas) is the most common fuel for heating, cooking, and power generation."
    },
    {
        topic: "Hydrocarbons",
        question: "Propane is used as a propellant in aerosol sprays and fuel for:",
        image: "",
        options: ["A. Jet engines", "B. Hot air balloons", "C. Rockets", "D. Refrigerators"],
        answer: "B",
        explanation: "Propane is widely used for heating, cooking, and lifting gas in hot air balloons."
    },
    {
        topic: "Hydrocarbons",
        question: "Octane is important in gasoline because it:",
        image: "",
        options: ["A. Prevents engine knock/damage", 
                  "B. Lowers fuel cost", 
                  "C. Increases flame soot", 
                  "D. Reduces fuel volume"],
        answer: "A",
        explanation: "Higher octane rating resists premature ignition, protecting engines from damage."
    },
    {
        topic: "Hydrocarbons",
        question: "Unsaturated hydrocarbons are defined as compounds containing at least one:",
        image: "",
        options: ["A. Single bond", "B. Double or triple bond", "C. Ring structure", "D. C–H bond"],
        answer: "B",
        explanation: "Unsaturated means not all valencies are filled by single bonds – multiple bonds exist."
    },
    {
        topic: "Hydrocarbons",
        question: "Alkenes contain at least one:",
        image: "",
        options: ["A. C–C single bond", "B. C–C double bond", "C. C–C triple bond", "D. Delocalized system"],
        answer: "B",
        explanation: "Alkenes = olefins; defined by presence of at least one carbon‑carbon double bond."
    },
    {
        topic: "Hydrocarbons",
        question: "The general formula for alkenes with one double bond is:",
        image: "",
        options: ["A. \\( C_nH_{2n+2} \\)", "B. \\( C_nH_{2n} \\)", "C. \\( C_nH_{2n-2} \\)", "D. \\( C_nH_n \\)"],
        answer: "B",
        explanation: "One double bond removes two hydrogens relative to alkanes → \\( C_nH_{2n} \\)."
    },
    {
        topic: "Hydrocarbons",
        question: "The simplest alkene is:",
        image: "",
        options: ["A. Methane", "B. Ethene", "C. Propene", "D. Ethyne"],
        answer: "B",
        explanation: "Ethene (ethylene, \\( C_2H_4 \\)) is the smallest alkene – you cannot have a double bond with only one carbon."
    },
    {
        topic: "Hydrocarbons",
        question: "Alkynes contain at least one:",
        image: "",
        options: ["A. Double bond", "B. Triple bond", "C. Single bond only", "D. Aromatic ring"],
        answer: "B",
        explanation: "Alkynes have at least one carbon‑carbon triple bond."
    },
    {
        topic: "Hydrocarbons",
        question: "The simplest alkyne is:",
        image: "",
        options: ["A. Ethene", "B. Ethyne", "C. Propane", "D. Benzene"],
        answer: "B",
        explanation: "Ethyne (acetylene, \\( C_2H_2 \\)) is the smallest alkyne."
    },
    {
        topic: "Hydrocarbons",
        question: "The general formula for alkynes with one triple bond is:",
        image: "",
        options: ["A. \\( C_nH_{2n+2} \\)", "B. \\( C_nH_{2n} \\)", "C. \\( C_nH_{2n-2} \\)", "D. \\( C_nH_{2n-4} \\)"],
        answer: "C",
        explanation: "A triple bond removes four hydrogens compared to alkanes → \\( C_nH_{2n-2} \\)."
    },
    {
        topic: "Hydrocarbons",
        question: "Which test is used to detect unsaturation in hydrocarbons?",
        image: "",
        options: ["A. Litmus test", "B. Bromine water test", "C. Flame test", "D. Solubility test"],
        answer: "B",
        explanation: "Bromine water is reddish‑brown; addition to alkenes/alkynes decolorizes it as bromine adds across the multiple bond."
    },
    {
        topic: "Hydrocarbons",
        question: "Benzene does not decolorize bromine water because:",
        image: "",
        options: ["A. It is saturated", 
                  "B. It undergoes substitution rather than addition easily", 
                  "C. It has no pi electrons", 
                  "D. It is a gas"],
        answer: "B",
        explanation: "Benzene’s delocalized pi system resists addition reactions; bromine water only decolorizes with typical unsaturated alkenes/alkynes."
    },
    {
        topic: "Hydrocarbons",
        question: "Alkenes are used commercially to:",
        image: "",
        options: ["A. Ripen fruits artificially", 
                  "B. Produce only fuels", 
                  "C. Form only cyclic compounds", 
                  "D. Stop plant growth"],
        answer: "A",
        explanation: "Ethene is the natural ripening hormone; it is widely used to artificially ripen fruits commercially."
    },
    {
        topic: "Hydrocarbons",
        question: "LDPE, used for grocery bags, is made from which alkene?",
        image: "",
        options: ["A. Propene", "B. Ethene", "C. Butene", "D. Ethyne"],
        answer: "B",
        explanation: "Low‑density polyethylene is formed by polymerizing ethene molecules."
    },
    {
        topic: "Hydrocarbons",
        question: "Mustard gas, a chemical warfare agent, is synthesized using:",
        image: "",
        options: ["A. Alkanes", "B. Alkenes", "C. Alkynes", "D. Aromatics"],
        answer: "B",
        explanation: "Mustard gas is prepared via addition reactions involving alkenes."
    },
    {
        topic: "Hydrocarbons",
        question: "Aromatic hydrocarbons are best defined as:",
        image: "",
        options: ["A. Any cyclic hydrocarbon", 
                  "B. Planar cyclic compounds with delocalized pi electrons", 
                  "C. All unsaturated hydrocarbons", 
                  "D. Compounds with only single bonds"],
        answer: "B",
        explanation: "Aromatics have special stability from delocalized pi electrons over a planar conjugated ring system."
    },
    {
        topic: "Hydrocarbons",
        question: "The most fundamental aromatic hydrocarbon is:",
        image: "",
        options: ["A. Cyclohexane", "B. Benzene", "C. Toluene", "D. Naphthalene"],
        answer: "B",
        explanation: "Benzene (\\( C_6H_6 \\)) is the simplest and defining aromatic compound."
    },
    {
        topic: "Hydrocarbons",
        question: "In the benzene ring, the carbon‑carbon bond order is:",
        image: "",
        options: ["A. Exactly 1", "B. Exactly 2", "C. Intermediate (1.5)", "D. Zero"],
        answer: "C",
        explanation: "Resonance makes all bonds identical – halfway between single and double bond character."
    },
    {
        topic: "Hydrocarbons",
        question: "The circle drawn inside the benzene ring represents:",
        image: "",
        options: ["A. Six single bonds", 
                  "B. Six double bonds", 
                  "C. Delocalized pi electrons spread over all six carbons", 
                  "D. No bonding"],
        answer: "C",
        explanation: "The circle symbolizes that the six pi electrons are not fixed between specific atoms but are shared equally across the whole ring."
    },
    {
        topic: "Hydrocarbons",
        question: "Aromatic hydrocarbons burn with a:",
        image: "",
        options: ["A. Clean blue flame", 
                  "B. Strong yellow sooty flame", 
                  "C. No flame", 
                  "D. Green flame"],
        answer: "B",
        explanation: "High carbon‑to‑hydrogen ratio causes incomplete combustion, producing soot and a yellow luminous flame."
    },
    {
        topic: "Hydrocarbons",
        question: "Toluene is an aromatic hydrocarbon also known as:",
        image: "",
        options: ["A. Dimethylbenzene", "B. Methylbenzene", "C. Ethylbenzene", "D. Phenol"],
        answer: "B",
        explanation: "Toluene = benzene with one methyl group attached → methylbenzene."
    },
    {
        topic: "Hydrocarbons",
        question: "How many positional isomers exist for xylene (dimethylbenzene)?",
        image: "",
        options: ["A. 2", "B. 3", "C. 4", "D. 5"],
        answer: "B",
        explanation: "Ortho‑ (1,2‑), meta‑ (1,3‑), para‑ (1,4‑) → three distinct isomers."
    },
    {
        topic: "Hydrocarbons",
        question: "Naphthalene consists of how many fused benzene rings?",
        image: "",
        options: ["A. 1", "B. 2", "C. 3", "D. 4"],
        answer: "B",
        explanation: "Naphthalene is two benzene rings fused along one common edge."
    },
    {
        topic: "Hydrocarbons",
        question: "Trinitrotoluene (TNT) is widely used for:",
        image: "",
        options: ["A. Fuel", "B. Explosives", "C. Solvents", "D. Drugs"],
        answer: "B",
        explanation: "TNT is a famous aromatic compound used extensively as an explosive material."
    },
    {
        topic: "Hydrocarbons",
        question: "Chlorophyll, the green pigment in plants, contains which type of hydrocarbon structure?",
        image: "",
        options: ["A. Aliphatic", "B. Aromatic", "C. Saturated cyclic", "D. Alkyne"],
        answer: "B",
        explanation: "Chlorophyll has aromatic ring systems that are essential for its light‑absorbing function."
    },
    {
        topic: "Hydrocarbons",
        question: "Aromatic hydrocarbons are mainly obtained commercially from:",
        image: "",
        options: ["A. Seawater", "B. Coal tar and petroleum", "C. Plants only", "D. Air"],
        answer: "B",
        explanation: "Coal tar is historically rich in aromatics; modern sources also include petroleum refining."
    },
    {
        topic: "Hydrocarbons",
        question: "Which class of hydrocarbons is most stable due to resonance?",
        image: "",
        options: ["A. Alkanes", "B. Alkenes", "C. Alkynes", "D. Aromatics"],
        answer: "D",
        explanation: "Delocalized pi electron system gives aromatic compounds exceptional stability – aromaticity."
    },
    {
        topic: "Hydrocarbons",
        question: "Aromatic compounds typically undergo which type of reaction preferentially?",
        image: "",
        options: ["A. Addition", "B. Electrophilic substitution", "C. Elimination", "D. Polymerization"],
        answer: "B",
        explanation: "They preserve the stable aromatic ring by substituting groups rather than adding across bonds."
    },
    {
        topic: "Hydrocarbons",
        question: "Which formula represents cyclohexane?",
        image: "",
        options: ["A. \\( C_6H_{12} \\)", "B. \\( C_6H_{14} \\)", "C. \\( C_6H_6 \\)", "D. \\( C_6H_{10} \\)"],
        answer: "A",
        explanation: "Monocyclic alkane: \\( C_nH_{2n} \\); n=6 → \\( C_6H_{12} \\)."
    },
    {
        topic: "Hydrocarbons",
        question: "The compound with formula \\( C_4H_8 \\) CANNOT be:",
        image: "",
        options: ["A. Butene", "B. Cyclobutane", "C. Butane", "D. Methylpropene"],
        answer: "C",
        explanation: "Butane is saturated alkane → \\( C_4H_{10} \\); all others fit \\( C_nH_{2n} \\)."
    },
    {
        topic: "Hydrocarbons",
        question: "Which hybridization is found in alkenes?",
        image: "",
        options: ["A. \\(sp^3\\)", "B. \\(sp^2\\)", "C. \\(sp\\)", "D. \\(sp^3d\\)"],
        answer: "B",
        explanation: "Double‑bonded carbons have three sigma bonds and one pi bond → trigonal planar \\(sp^2\\) hybridization."
    },
    {
        topic: "Hydrocarbons",
        question: "Which hybridization is found in alkynes?",
        image: "",
        options: ["A. \\(sp^3\\)", "B. \\(sp^2\\)", "C. \\(sp\\)", "D. \\(sp^3d\\)"],
        answer: "C",
        explanation: "Triple‑bonded carbons have two sigma bonds and two pi bonds → linear \\(sp\\) hybridization."
    },
    {
        topic: "Hydrocarbons",
        question: "A carbon‑carbon triple bond consists of:",
        image: "",
        options: ["A. Three sigma bonds", 
                  "B. One sigma + two pi bonds", 
                  "C. Two sigma + one pi bond", 
                  "D. Three pi bonds"],
        answer: "B",
        explanation: "All multiple bonds contain exactly one sigma bond; triple bonds add two pi bonds."
    },
    {
        topic: "Hydrocarbons",
        question: "Which bond is shortest?",
        image: "",
        options: ["A. C–C single", "B. C=C double", "C. C≡C triple", "D. All equal"],
        answer: "C",
        explanation: "Higher bond order pulls atoms closer – triple bond is shortest and strongest."
    },
    {
        topic: "Hydrocarbons",
        question: "Which bond allows free rotation?",
        image: "",
        options: ["A. C–C single bond", "B. C=C double bond", "C. C≡C triple bond", "D. All bonds"],
        answer: "A",
        explanation: "Only sigma bonds allow rotation; pi bonds restrict rotation, causing cis‑trans isomerism."
    },
    {
        topic: "Hydrocarbons",
        question: "Geometrical (cis‑trans) isomerism is possible in:",
        image: "",
        options: ["A. Alkanes", "B. Alkenes", "C. Alkynes", "D. Methane"],
        answer: "B",
        explanation: "Restricted rotation around double bonds creates different spatial arrangements."
    },
    {
        topic: "Hydrocarbons",
        question: "The general formula for a bicyclic saturated hydrocarbon is:",
        image: "",
        options: ["A. \\( C_nH_{2n+2} \\)", "B. \\( C_nH_{2n} \\)", "C. \\( C_nH_{2n-2} \\)", "D. \\( C_nH_{2n-4} \\)"],
        answer: "C",
        explanation: "Two rings remove four hydrogens total from the alkane formula → \\( C_nH_{2n+2-4} = C_nH_{2n-2} \\)."
    },
    {
        topic: "Hydrocarbons",
        question: "Which alkane has the highest boiling point?",
        image: "",
        options: ["A. Methane", "B. Propane", "C. Pentane", "D. Heptane"],
        answer: "D",
        explanation: "Heptane has the longest chain (7 carbons) → strongest intermolecular forces → highest boiling point."
    },
    {
        topic: "Hydrocarbons",
        question: "Isopentane and neopentane are examples of:",
        image: "",
        options: ["A. Functional isomers", "B. Chain isomers", "C. Position isomers", "D. Metamers"],
        answer: "B",
        explanation: "Same formula \\( C_5H_{12} \\), only difference is branching pattern of the carbon chain."
    },
    {
        topic: "Hydrocarbons",
        question: "Cycloalkanes are classified as:",
        image: "",
        options: ["A. Unsaturated aliphatic", 
                  "B. Saturated aliphatic (alicyclic)", 
                  "C. Aromatic", 
                  "D. Alkynes"],
        answer: "B",
        explanation: "They are saturated (all single bonds) but cyclic – classed as alicyclic aliphatic hydrocarbons."
    },
    {
        topic: "Hydrocarbons",
        question: "Which is NOT a property of alkanes?",
        image: "",
        options: ["A. Generally unreactive at room temp", 
                  "B. Undergo substitution reactions", 
                  "C. Polar molecules", 
                  "D. Burn completely to \\( CO_2 \\) and \\( H_2O \\)"],
        answer: "C",
        explanation: "Alkanes are non‑polar due to almost identical electronegativity of C and H."
    },
    {
        topic: "Hydrocarbons",
        question: "Complete combustion of any hydrocarbon produces:",
        image: "",
        options: ["A. Carbon and water only", 
                  "B. Carbon dioxide and water only", 
                  "C. Carbon monoxide only", 
                  "D. Hydrogen and carbon"],
        answer: "B",
        explanation: "With sufficient oxygen: \\( C_xH_y + O_2 \\to CO_2 + H_2O \\)."
    },
    {
        topic: "Hydrocarbons",
        question: "Incomplete combustion of hydrocarbons produces:",
        image: "",
        options: ["A. Only \\( CO_2 \\)", "B. CO or soot + water", "C. Only hydrogen", "D. No products"],
        answer: "B",
        explanation: "Insufficient oxygen yields carbon monoxide (toxic) or solid carbon (soot) instead of \\( CO_2 \\)."
    },
    {
        topic: "Hydrocarbons",
        question: "Ethyne is used industrially in:",
        image: "",
        options: ["A. Welding (oxy‑acetylene flame)", 
                  "B. Making rubber only", 
                  "C. Ripening fruits", 
                  "D. Refrigeration"],
        answer: "A",
        explanation: "Oxy‑acetylene flames reach >3000°C – used for cutting and welding metals."
    },
    {
        topic: "Hydrocarbons",
        question: "Which statement about aromaticity is TRUE?",
        image: "",
        options: ["A. All cyclic compounds are aromatic", 
                  "B. Aromatics follow Hückel’s rule: \\( 4n+2 \\) pi electrons", 
                  "C. Aromatics are highly unstable", 
                  "D. Aromatics have localized pi electrons"],
        answer: "B",
        explanation: "For a planar conjugated ring to be aromatic, it must have \\( 4n+2 \\) delocalized pi electrons."
    },
    {
        topic: "Hydrocarbons",
        question: "Benzene has how many delocalized pi electrons?",
        image: "",
        options: ["A. 2", "B. 4", "C. 6", "D. 8"],
        answer: "C",
        explanation: "Three double bonds contribute 6 pi electrons total, fully delocalized over the ring."
    },
    {
        topic: "Hydrocarbons",
        question: "Which compound is NOT aromatic?",
        image: "",
        options: ["A. Benzene", "B. Cyclohexane", "C. Toluene", "D. Naphthalene"],
        answer: "B",
        explanation: "Cyclohexane is saturated, has no pi electrons, and is not planar conjugated – not aromatic."
    },
    {
        topic: "Hydrocarbons",
        question: "The bond angle around an \\(sp^2\\) carbon in ethene is approximately:",
        image: "",
        options: ["A. 109.5°", "B. 120°", "C. 180°", "D. 60°"],
        answer: "B",
        explanation: "Trigonal planar geometry gives ideal bond angles of 120°."
    },
    {
        topic: "Hydrocarbons",
        question: "The bond angle around an \\(sp\\) carbon in ethyne is:",
        image: "",
        options: ["A. 109.5°", "B. 120°", "C. 180°", "D. 90°"],
        answer: "C",
        explanation: "Linear geometry gives a 180° bond angle."
    },
    {
        topic: "Hydrocarbons",
        question: "Polystyrene, used for cups and packaging, is made from:",
        image: "",
        options: ["A. Ethene", "B. Propene", "C. Styrene", "D. Ethyne"],
        answer: "C",
        explanation: "Styrene (vinylbenzene) polymerizes to form polystyrene."
    },
    {
        topic: "Hydrocarbons",
        question: "Which is a correct increasing order of boiling point?",
        image: "",
        options: ["A. Butane < ethane < propane", 
                  "B. Ethane < propane < butane", 
                  "C. Propane < ethane < butane", 
                  "D. Butane < propane < ethane"],
        answer: "B",
        explanation: "Boiling point rises with chain length: ethane (‑89°C) < propane (‑42°C) < butane (0°C)."
    },
    {
        topic: "Hydrocarbons",
        question: "A triple bond located between two carbon atoms is called the:",
        image: "",
        options: ["A. Methyl group", "B. Ethynyl group", "C. Propionyl group", "D. Propargyl group"],
        answer: "B",
        explanation: "The –C≡C– fragment is the ethynyl group."
    },
    {
        topic: "Hydrocarbons",
        question: "Which cycloalkane has least ring strain?",
        image: "",
        options: ["A. Cyclopropane", "B. Cyclobutane", "C. Cyclopentane", "D. Cyclohexane"],
        answer: "D",
        explanation: "Cyclohexane can adopt conformations where bond angles are almost perfect tetrahedral – minimal strain."
    },
    {
        topic: "Hydrocarbons",
        question: "Petroleum is primarily a mixture of:",
        image: "",
        options: ["A. Alkanes and cycloalkanes", 
                  "B. Only aromatics", 
                  "C. Only alkynes", 
                  "D. Oxygenated compounds"],
        answer: "A",
        explanation: "Crude oil consists mostly of saturated hydrocarbons with smaller amounts of aromatics."
    },
    {
        topic: "Hydrocarbons",
        question: "Which process converts alkanes into more useful smaller hydrocarbons?",
        image: "",
        options: ["A. Polymerization", "B. Cracking", "C. Hydrogenation", "D. Halogenation"],
        answer: "B",
        explanation: "Cracking breaks long chains into shorter, more valuable molecules like gasoline fractions."
    },
    {
        topic: "Hydrocarbons",
        question: "How many structural isomers exist for butane?",
        image: "",
        options: ["A. 1", "B. 2", "C. 3", "D. 4"],
        answer: "B",
        explanation: "n‑butane (straight chain) and 2‑methylpropane (branched) – only two isomers."
    },
    {
        topic: "Hydrocarbons",
        question: "The carbon‑hydrogen bond in hydrocarbons is:",
        image: "",
        options: ["A. Ionic", "B. Polar covalent", "C. Non‑polar covalent", "D. Metallic"],
        answer: "C",
        explanation: "Electronegativity difference ~0.4 – effectively non‑polar for all practical purposes."
    },
    {
        topic: "Hydrocarbons",
        question: "Which of the following is NOT an aliphatic hydrocarbon?",
        image: "",
        options: ["A. Hexane", "B. Cyclohexane", "C. Benzene", "D. Hexene"],
        answer: "C",
        explanation: "Benzene is aromatic; all others are aliphatic (open or non‑aromatic cyclic)."
    },
    {
        topic: "Hydrocarbons",
        question: "The ratio of carbon to hydrogen is highest in:",
        image: "",
        options: ["A. Alkanes", "B. Alkenes", "C. Alkynes", "D. Aromatics"],
        answer: "D",
        explanation: "Aromatics like benzene have formula \\( C_nH_n \\) – highest C:H ratio of all hydrocarbon classes."
    },
    {
        topic: "Hydrocarbons",
        question: "Which statement correctly describes saturated hydrocarbons?",
        image: "",
        options: ["A. They readily undergo addition reactions", 
                  "B. They only undergo substitution reactions", 
                  "C. They contain multiple bonds", 
                  "D. They are all liquids at room temp"],
        answer: "B",
        explanation: "No multiple bonds to add across; they react by substituting H atoms for other groups."
    },
    {
        topic: "Hydrocarbons",
        question: "The term olefin refers specifically to:",
        image: "",
        options: ["A. Alkanes", "B. Alkenes", "C. Alkynes", "D. Aromatics"],
        answer: "B",
        explanation: "‘Olefin’ is an older name for alkenes, meaning ‘oil‑forming’ from early reactions."
    },
    {
        topic: "Hydrocarbons",
        question: "Acetylene is the common name for:",
        image: "",
        options: ["A. Ethene", "B. Ethyne", "C. Propane", "D. Benzene"],
        answer: "B",
        explanation: "Acetylene is the common name for ethyne (\\( C_2H_2 \\))."
    },
    {
        topic: "Hydrocarbons",
        question: "Which aromatic compound is used in mothballs?",
        image: "",
        options: ["A. Benzene", "B. Toluene", "C. Naphthalene", "D. Xylene"],
        answer: "C",
        explanation: "Naphthalene’s strong odour repels moths and insects."
    },
    {
        topic: "Hydrocarbons",
        question: "Carbon‑carbon bond length follows the order:",
        image: "",
        options: ["A. Single > double > triple", 
                  "B. Triple > double > single", 
                  "C. Double > single > triple", 
                  "D. All equal"],
        answer: "A",
        explanation: "Bond strength increases and length decreases with bond order: single longest, triple shortest."
    },
    {
        topic: "Hydrocarbons",
        question: "Which of these is a monocyclic aromatic hydrocarbon?",
        image: "",
        options: ["A. Naphthalene", "B. Anthracene", "C. Benzene", "D. Cyclohexane"],
        answer: "C",
        explanation: "Benzene has one ring; naphthalene/anthracene are polycyclic; cyclohexane is not aromatic."
    },
    {
        topic: "Hydrocarbons",
        question: "Hydrocarbons are used in the manufacture of all EXCEPT:",
        image: "",
        options: ["A. Plastics", "B. Dyes", "C. Soaps/detergents", "D. Salts like NaCl"],
        answer: "D",
        explanation: "Hydrocarbons are carbon‑hydrogen compounds; ionic salts like NaCl contain no carbon framework."
    },
    {
        topic: "Hydrocarbons",
        question: "Which physical property generally increases with molecular mass in alkanes?",
        image: "",
        options: ["A. Volatility", "B. Melting/boiling point", "C. Flammability", "D. Polarity"],
        answer: "B",
        explanation: "Higher mass = stronger intermolecular forces = higher melting/boiling points and lower volatility."
    },
    {
        topic: "Hydrocarbons",
        question: "The key distinguishing feature between alkanes and cycloalkanes is:",
        image: "",
        options: ["A. Presence of carbon", 
                  "B. Ring vs open chain structure", 
                  "C. Presence of hydrogen", 
                  "D. Type of atoms present"],
        answer: "B",
        explanation: "Both are saturated; only difference is whether the carbon skeleton is open or closed into a ring."
    },
    {
        topic: "Organic functional groups",
        question: "A functional group is best defined as:",
        image: "",
        options: [
            "A. Any carbon-hydrogen bond in a molecule",
            "B. A specific group of atoms/bonds responsible for characteristic chemical reactions",
            "C. The entire carbon backbone of a molecule",
            "D. Only reactive single bonds in a compound"
        ],
        answer: "B",
        explanation: "Functional groups are defined as specific atom arrangements that determine a compound’s reactivity, properties, and naming; identical functional groups undergo similar reactions regardless of the rest of the molecule."
    },
    {
        topic: "Organic functional groups",
        question: "When naming an alcohol via IUPAC rules, the terminal \"-e\" of the parent alkane is replaced with:",
        image: "",
        options: [
            "A. \"-al\"",
            "B. \"-one\"",
            "C. \"-ol\"",
            "D. \"-oic acid\""
        ],
        answer: "C",
        explanation: "Alkanols (alcohols) use the suffix \"-ol\"; for example, propane → propanol."
    },
    {
        topic: "Organic functional groups",
        question: "If a higher-priority functional group is present alongside a hydroxyl group, the hydroxyl group is indicated by the prefix:",
        image: "",
        options: [
            "A. \"hydro-\"",
            "B. \"hydroxy-\"",
            "C. \"oxo-\"",
            "D. \"keto-\""
        ],
        answer: "B",
        explanation: "\"-ol\" is only used when alcohol is the highest-priority group; otherwise, \"hydroxy-\" is used as a substituent prefix."
    },
    {
        topic: "Organic functional groups",
        question: "The general molecular formula for a simple alkanol is:",
        image: "",
        options: [
            "A. \\( C_nH_{2n+1}OH \\)",
            "B. \\( C_nH_{2n}OH \\)",
            "C. \\( C_nH_{2n-1}OH \\)",
            "D. \\( C_nH_{2n+2}OH \\)"
        ],
        answer: "A",
        explanation: "Alcohols are derived from alkanes (\\( C_nH_{2n+2} \\)) by replacing one H with –OH, giving \\( C_nH_{2n+1}OH \\)."
    },
    {
        topic: "Organic functional groups",
        question: "A primary (1°) alcohol is defined as one where the –OH-bearing carbon is bonded to how many other carbon atoms?",
        image: "",
        options: [
            "A. 0",
            "B. 1",
            "C. 2",
            "D. 3"
        ],
        answer: "B",
        explanation: "1° alcohol: –OH carbon attached to 1 other C; 2°: attached to 2 C; 3°: attached to 3 C."
    },
    {
        topic: "Organic functional groups",
        question: "The bond angle around the oxygen atom in an alcohol is closest to:",
        image: "",
        options: [
            "A. 60°",
            "B. 109°",
            "C. 120°",
            "D. 180°"
        ],
        answer: "B",
        explanation: "Oxygen in alcohols is \\(sp^3\\) hybridized with two lone pairs, giving a bent geometry with bond angle ~109°, similar to water."
    },
    {
        topic: "Organic functional groups",
        question: "Which general formula represents an ether?",
        image: "",
        options: [
            "A. \\( R-OH \\)",
            "B. \\( R-O-R' \\)",
            "C. \\( R-CHO \\)",
            "D. \\( R-COOH \\)"
        ],
        answer: "B",
        explanation: "Ethers have an oxygen atom covalently bonded to two alkyl/aryl groups, written as \\( R-O-R' \\)."
    },
    {
        topic: "Organic functional groups",
        question: "The C–O–C bond angle in ethers is approximately:",
        image: "",
        options: [
            "A. 90°",
            "B. 104.5°",
            "C. 120°",
            "D. 180°"
        ],
        answer: "B",
        explanation: "The ether oxygen is \\(sp^3\\) hybridized; lone pair repulsion compresses the ideal tetrahedral angle to ~104.5°."
    },
    {
        topic: "Organic functional groups",
        question: "Compared to ordinary hydrocarbon chains, alpha-hydrogens adjacent to an ether oxygen are:",
        image: "",
        options: [
            "A. Less acidic",
            "B. More acidic",
            "C. Equally acidic",
            "D. Not acidic at all"
        ],
        answer: "B",
        explanation: "Oxygen’s high electronegativity withdraws electron density, weakening C–H bonds and making alpha-hydrogens more acidic."
    },
    {
        topic: "Organic functional groups",
        question: "A ketone contains a carbonyl group bonded to:",
        image: "",
        options: [
            "A. One H and one R group",
            "B. Two R groups",
            "C. Two H atoms",
            "D. An –OH group and an R group"
        ],
        answer: "B",
        explanation: "Ketone structure: \\( RC(=O)R' \\); the carbonyl carbon links to two carbon-containing substituents."
    },
    {
        topic: "Organic functional groups",
        question: "When naming ketones, the parent alkane suffix is changed to:",
        image: "",
        options: [
            "A. \"-al\"",
            "B. \"-one\"",
            "C. \"-oic acid\"",
            "D. \"-ether\""
        ],
        answer: "B",
        explanation: "IUPAC rule: replace alkane \"-e\" with \"-one\"; e.g., propane → propanone."
    },
    {
        topic: "Organic functional groups",
        question: "Which prefixes indicate a ketone group when it is not the highest-priority functional group?",
        image: "",
        options: [
            "A. \"hydroxy-\" or \"oxo-\"",
            "B. \"oxo-\" or \"keto-\"",
            "C. \"keto-\" or \"carboxy-\"",
            "D. \"oxo-\" or \"hydro-\""
        ],
        answer: "B",
        explanation: "\"oxo-\" and \"keto-\" are the accepted prefixes for ketone groups when a higher-priority group is present."
    },
    {
        topic: "Organic functional groups",
        question: "The carbonyl carbon in a ketone has which hybridization?",
        image: "",
        options: [
            "A. \\(sp\\)",
            "B. \\(sp^2\\)",
            "C. \\(sp^3\\)",
            "D. \\(sp^3d\\)"
        ],
        answer: "B",
        explanation: "The carbonyl carbon forms three sigma bonds and one pi bond, requiring trigonal planar \\(sp^2\\) hybridization."
    },
    {
        topic: "Organic functional groups",
        question: "Bond angles around the carbonyl carbon of a ketone are approximately:",
        image: "",
        options: [
            "A. 109.5°",
            "B. 120°",
            "C. 180°",
            "D. 60°"
        ],
        answer: "B",
        explanation: "Trigonal planar geometry from \\(sp^2\\) hybridization gives bond angles near 120°."
    },
    {
        topic: "Organic functional groups",
        question: "Compared to alcohols of similar molar mass, ketones are:",
        image: "",
        options: [
            "A. Less volatile",
            "B. More volatile",
            "C. Equally volatile",
            "D. Non-volatile"
        ],
        answer: "B",
        explanation: "Alcohols form strong intermolecular hydrogen bonds; ketones are polar but cannot act as hydrogen bond donors, so they have weaker intermolecular forces and higher volatility."
    },
    {
        topic: "Organic functional groups",
        question: "Ketones and aldehydes exist in equilibrium with their enol form via a process called:",
        image: "",
        options: [
            "A. Geometrical isomerism",
            "B. Keto-enol tautomerism",
            "C. Chain isomerism",
            "D. Optical isomerism"
        ],
        answer: "B",
        explanation: "Proton shift between the carbonyl oxygen and an alpha-carbon hydrogen creates rapid equilibrium between keto and enol forms."
    },
    {
        topic: "Organic functional groups",
        question: "An aldehyde contains a carbonyl group bonded to:",
        image: "",
        options: [
            "A. Two alkyl groups",
            "B. One alkyl group and one hydrogen atom",
            "C. Two hydrogen atoms only",
            "D. An –OH group"
        ],
        answer: "B",
        explanation: "Aldehyde structure: \\( R-CHO \\); the carbonyl is always at the end of the chain with one attached hydrogen."
    },
    {
        topic: "Organic functional groups",
        question: "When naming aldehydes, the parent alkane suffix is replaced with:",
        image: "",
        options: [
            "A. \"-ol\"",
            "B. \"-one\"",
            "C. \"-al\"",
            "D. \"-oate\""
        ],
        answer: "C",
        explanation: "IUPAC rule: drop terminal \"-e\" and add \"-al\"; e.g., ethane → ethanal."
    },
    {
        topic: "Organic functional groups",
        question: "The key structural difference between aldehydes and ketones is that aldehydes have the carbonyl group:",
        image: "",
        options: [
            "A. Between two carbon atoms",
            "B. At the end of the carbon skeleton",
            "C. Bonded to an –OH group",
            "D. Bonded to two oxygen atoms"
        ],
        answer: "B",
        explanation: "Aldehydes have the carbonyl on a terminal carbon; ketones have it on an internal carbon."
    },
    {
        topic: "Organic functional groups",
        question: "A carboxyl functional group consists of:",
        image: "",
        options: [
            "A. Only a carbonyl group",
            "B. Carbonyl group bonded to a hydroxyl group on the same carbon",
            "C. Two hydroxyl groups on one carbon",
            "D. An ether linkage and a carbonyl"
        ],
        answer: "B",
        explanation: "Carboxyl group = \\( -COOH \\): a carbonyl (C=O) covalently bound to a hydroxyl (–OH) on the same carbon atom."
    },
    {
        topic: "Organic functional groups",
        question: "Carboxylic acids are classified as Brønsted-Lowry acids because they:",
        image: "",
        options: [
            "A. Accept protons",
            "B. Donate protons",
            "C. Accept electrons",
            "D. Donate electrons"
        ],
        answer: "B",
        explanation: "The –OH proton in –COOH is easily lost as \\( H^+ \\), making carboxylic acids proton donors."
    },
    {
        topic: "Organic functional groups",
        question: "Carboxylic acids are more acidic than alcohols primarily because:",
        image: "",
        options: [
            "A. They have more oxygen atoms",
            "B. The conjugate base (carboxylate ion) is resonance-stabilized",
            "C. They form weaker hydrogen bonds",
            "D. They have higher molar mass"
        ],
        answer: "B",
        explanation: "The negative charge on the carboxylate ion is delocalized equally over two oxygen atoms; alkoxide ion charge is localized on one oxygen, making alcohols less acidic."
    },
    {
        topic: "Organic functional groups",
        question: "A compound with two carboxyl groups is called a:",
        image: "",
        options: [
            "A. Monocarboxylic acid",
            "B. Dicarboxylic acid",
            "C. Tricarboxylic acid",
            "D. Polyether acid"
        ],
        answer: "B",
        explanation: "Prefixes indicate number of –COOH groups: mono- (1), di- (2), tri- (3)."
    },
    {
        topic: "Organic functional groups",
        question: "The most common IUPAC suffix for carboxylic acids is:",
        image: "",
        options: [
            "A. \"-al\"",
            "B. \"-one\"",
            "C. \"-oic acid\"",
            "D. \"-ol\""
        ],
        answer: "C",
        explanation: "Examples: methane → methanoic acid; ethane → ethanoic acid."
    },
    {
        topic: "Organic functional groups",
        question: "Which of the following is a secondary alcohol?",
        image: "",
        options: [
            "A. Ethanol \\( CH_3CH_2OH \\)",
            "B. Propan-2-ol \\( (CH_3)_2CHOH \\)",
            "C. 2-Methylpropan-2-ol \\( (CH_3)_3COH \\)",
            "D. Methanol \\( CH_3OH \\)"
        ],
        answer: "B",
        explanation: "Propan-2-ol: –OH carbon is bonded to two other carbons; ethanol/methanol are 1°, 2-methylpropan-2-ol is 3°."
    },
    {
        topic: "Organic functional groups",
        question: "Which functional group has highest priority in IUPAC naming?",
        image: "",
        options: [
            "A. Alcohol",
            "B. Aldehyde",
            "C. Ketone",
            "D. Carboxylic acid"
        ],
        answer: "D",
        explanation: "Priority order: carboxylic acid > aldehyde > ketone > alcohol; higher-priority groups define the parent suffix."
    },
    {
        topic: "Organic functional groups",
        question: "The structure \\( CH_3OCH_2CH_3 \\) is an example of an:",
        image: "",
        options: [
            "A. Alcohol",
            "B. Ether",
            "C. Aldehyde",
            "D. Ketone"
        ],
        answer: "B",
        explanation: "Fits the general formula \\( R-O-R' \\) (methyl ethyl ether), no –OH or carbonyl group."
    },
    {
        topic: "Organic functional groups",
        question: "Which compound is an aldehyde?",
        image: "",
        options: [
            "A. \\( CH_3COCH_3 \\)",
            "B. \\( CH_3CH_2CHO \\)",
            "C. \\( CH_3CH_2OH \\)",
            "D. \\( CH_3COOH \\)"
        ],
        answer: "B",
        explanation: "Propanal (\\( CH_3CH_2CHO \\)) has terminal –CHO; A is ketone, C is alcohol, D is carboxylic acid."
    },
    {
        topic: "Organic functional groups",
        question: "Which compound is a ketone?",
        image: "",
        options: [
            "A. \\( HCHO \\)",
            "B. \\( CH_3COCH_3 \\)",
            "C. \\( CH_3CH_2OH \\)",
            "D. \\( CH_3OCH_3 \\)"
        ],
        answer: "B",
        explanation: "Propanone (acetone) has carbonyl between two alkyl groups; A is aldehyde, C is alcohol, D is ether."
    },
    {
        topic: "Organic functional groups",
        question: "Which compound is a carboxylic acid?",
        image: "",
        options: [
            "A. \\( CH_3CH_2OH \\)",
            "B. \\( CH_3COOH \\)",
            "C. \\( CH_3COCH_3 \\)",
            "D. \\( CH_3CHO \\)"
        ],
        answer: "B",
        explanation: "Ethanoic acid contains the –COOH group; others lack this arrangement."
    },
    {
        topic: "Organic functional groups",
        question: "Hydrogen bonding is strongest in which class of compounds?",
        image: "",
        options: [
            "A. Ethers",
            "B. Alcohols",
            "C. Ketones",
            "D. Alkanes"
        ],
        answer: "B",
        explanation: "Alcohols have –OH groups that act as both hydrogen bond donors and acceptors; ethers/ketones are only acceptors, alkanes have no H-bonding ability."
    },
    {
        topic: "Organic functional groups",
        question: "As molecular mass increases in alcohols, boiling point:",
        image: "",
        options: [
            "A. Decreases",
            "B. Increases",
            "C. Remains constant",
            "D. Drops to zero"
        ],
        answer: "B",
        explanation: "Longer carbon chains increase van der Waals forces, raising boiling point alongside hydrogen bonding effects."
    },
    {
        topic: "Organic functional groups",
        question: "Branched alcohols have lower boiling points than straight-chain isomers because:",
        image: "",
        options: [
            "A. They form stronger hydrogen bonds",
            "B. Reduced surface area weakens intermolecular forces",
            "C. They are less polar",
            "D. They have lower molecular mass"
        ],
        answer: "B",
        explanation: "Branching prevents close packing and reduces contact area, lowering dispersion forces and boiling point."
    },
    {
        topic: "Organic functional groups",
        question: "Which alcohol is most soluble in water?",
        image: "",
        options: [
            "A. Methanol",
            "B. Propanol",
            "C. Pentanol",
            "D. Octanol"
        ],
        answer: "A",
        explanation: "Short-chain alcohols are miscible with water due to dominant –OH H-bonding; longer chains become increasingly hydrophobic."
    },
    {
        topic: "Organic functional groups",
        question: "In IUPAC naming, the position of the –OH group is indicated by a number placed:",
        image: "",
        options: [
            "A. Before the parent chain only",
            "B. Between parent chain name and \"-ol\"",
            "C. After the \"-ol\" suffix",
            "D. Before the \"hydroxy-\" prefix only"
        ],
        answer: "B",
        explanation: "Standard format: propan-1-ol or 1-propanol; number specifies which carbon bears the functional group."
    },
    {
        topic: "Organic functional groups",
        question: "A tertiary alcohol has the –OH carbon bonded to:",
        image: "",
        options: [
            "A. 1 carbon atom",
            "B. 2 carbon atoms",
            "C. 3 carbon atoms",
            "D. 4 carbon atoms"
        ],
        answer: "C",
        explanation: "Classification is based on carbons attached to the carbinol carbon; 3° = three adjacent alkyl groups."
    },
    {
        topic: "Organic functional groups",
        question: "Which statement about ethers is TRUE?",
        image: "",
        options: [
            "A. They form strong hydrogen bonds with themselves",
            "B. They can act as hydrogen bond acceptors",
            "C. They have higher boiling points than alcohols of equal mass",
            "D. They are highly soluble in all solvents"
        ],
        answer: "B",
        explanation: "Ether oxygen has lone pairs to accept H-bonds but no attached H to donate; they are polar but less so than alcohols."
    },
    {
        topic: "Organic functional groups",
        question: "Acetone (propanone) is classified as a:",
        image: "",
        options: [
            "A. Aldehyde",
            "B. Ketone",
            "C. Alcohol",
            "D. Ether"
        ],
        answer: "B",
        explanation: "Structure \\( (CH_3)_2CO \\): carbonyl between two methyl groups, satisfying ketone definition."
    },
    {
        topic: "Organic functional groups",
        question: "Formaldehyde (methanal) is the simplest:",
        image: "",
        options: [
            "A. Ketone",
            "B. Aldehyde",
            "C. Alcohol",
            "D. Carboxylic acid"
        ],
        answer: "B",
        explanation: "Structure \\( HCHO \\): the only aldehyde where R = H."
    },
    {
        topic: "Organic functional groups",
        question: "The carbonyl group is defined as:",
        image: "",
        options: [
            "A. C–O single bond",
            "B. C=O double bond",
            "C. C≡O triple bond",
            "D. O–H bond"
        ],
        answer: "B",
        explanation: "Carbonyl is the characteristic carbon-oxygen double bond found in aldehydes, ketones, carboxylic acids, and derivatives."
    },
    {
        topic: "Organic functional groups",
        question: "Alpha-hydrogens in carbonyl compounds are bonded to carbons:",
        image: "",
        options: [
            "A. Directly attached to the carbonyl carbon",
            "B. Two positions away from the carbonyl",
            "C. At the end of the chain",
            "D. Only on oxygen atoms"
        ],
        answer: "A",
        explanation: "α-carbon = adjacent to C=O; α-hydrogens are acidic and enable tautomerism/enolate formation."
    },
    {
        topic: "Organic functional groups",
        question: "Enolate ions form when:",
        image: "",
        options: [
            "A. Acid donates a proton to carbonyl oxygen",
            "B. Base removes an alpha-hydrogen from a carbonyl compound",
            "C. Water adds across a double bond",
            "D. Ether reacts with alcohol"
        ],
        answer: "B",
        explanation: "Deprotonation of α-carbon generates a resonance-stabilized anion called an enolate."
    },
    {
        topic: "Organic functional groups",
        question: "Carboxylic acid derivatives include all EXCEPT:",
        image: "",
        options: [
            "A. Esters",
            "B. Amides",
            "C. Acid chlorides",
            "D. Alkanes"
        ],
        answer: "D",
        explanation: "Derivatives retain the acyl group (R–CO–) with –OH replaced by other groups; alkanes have no carbonyl."
    },
    {
        topic: "Organic functional groups",
        question: "The carboxylate ion is stabilized by:",
        image: "",
        options: [
            "A. Inductive effect only",
            "B. Resonance delocalization over two oxygen atoms",
            "C. Hydrogen bonding only",
            "D. Steric hindrance"
        ],
        answer: "B",
        explanation: "The negative charge is shared equally between the two oxygen atoms, lowering energy and increasing stability."
    },
    {
        topic: "Organic functional groups",
        question: "Which compound has the highest boiling point?",
        image: "",
        options: [
            "A. Butane",
            "B. Propanone",
            "C. Propanal",
            "D. Propanoic acid"
        ],
        answer: "D",
        explanation: "Carboxylic acids form strong dimers via two hydrogen bonds per molecule, giving higher boiling points than aldehydes, ketones, or alkanes of similar mass."
    },
    {
        topic: "Organic functional groups",
        question: "The correct IUPAC name for \\( CH_3CH(OH)CH_3 \\) is:",
        image: "",
        options: [
            "A. Propan-1-ol",
            "B. Propan-2-ol",
            "C. 2-Propanol",
            "D. Methylethanol"
        ],
        answer: "B",
        explanation: "Three-carbon chain; –OH on carbon 2; preferred format: propan-2-ol."
    },
    {
        topic: "Organic functional groups",
        question: "The correct IUPAC name for \\( CH_3CH_2COCH_3 \\) is:",
        image: "",
        options: [
            "A. Butan-2-one",
            "B. Propan-2-one",
            "C. Butanal",
            "D. 2-Butanal"
        ],
        answer: "A",
        explanation: "Four-carbon chain; carbonyl on carbon 2; suffix \"-one\" → butan-2-one."
    },
    {
        topic: "Organic functional groups",
        question: "The correct IUPAC name for \\( CH_3CH_2CH_2COOH \\) is:",
        image: "",
        options: [
            "A. Propan-1-oic acid",
            "B. Butanoic acid",
            "C. Propanoic acid",
            "D. Butanal"
        ],
        answer: "B",
        explanation: "Four carbons total including –COOH carbon; suffix \"-oic acid\" → butanoic acid."
    },
    {
        topic: "Organic functional groups",
        question: "When an aldehyde is attached to a ring, the suffix used is:",
        image: "",
        options: [
            "A. \"-carbaldehyde\"",
            "B. \"-al\"",
            "C. \"-one\"",
            "D. \"-oic acid\""
        ],
        answer: "A",
        explanation: "Example: cyclohexanecarbaldehyde; the ring carbon attached to –CHO is not counted in the parent chain."
    },
    {
        topic: "Organic functional groups",
        question: "Which functional group is NOT present in the molecule \\( HOCH_2CH_2CHO \\)?",
        image: "",
        options: [
            "A. Hydroxyl",
            "B. Aldehyde",
            "C. Carbonyl",
            "D. Carboxyl"
        ],
        answer: "D",
        explanation: "Contains –OH and –CHO (aldehyde/carbonyl); no –COOH group."
    },
    {
        topic: "Organic functional groups",
        question: "In a compound containing both –OH and –CHO groups, which is named as the parent suffix?",
        image: "",
        options: [
            "A. \"-ol\"",
            "B. \"-al\"",
            "C. \"-oic acid\"",
            "D. \"-one\""
        ],
        answer: "B",
        explanation: "Aldehyde has higher priority than alcohol; –OH is named as \"hydroxy-\" substituent."
    },
    {
        topic: "Organic functional groups",
        question: "Which statement about functional groups is CORRECT?",
        image: "",
        options: [
            "A. They only affect physical properties",
            "B. They determine chemical reactivity and serve as naming basis",
            "C. They never influence molecular shape",
            "D. They are only found in aromatic compounds"
        ],
        answer: "B",
        explanation: "Functional groups govern reactivity, physical properties, and IUPAC nomenclature rules."
    },
    {
        topic: "Organic functional groups",
        question: "The simplest ether is:",
        image: "",
        options: [
            "A. Methoxymethane",
            "B. Methanol",
            "C. Ethanal",
            "D. Dimethylketone"
        ],
        answer: "A",
        explanation: "Dimethyl ether (\\( CH_3OCH_3 \\)) is the smallest ether; you cannot form an ether with only one carbon atom."
    },
    {
        topic: "Organic functional groups",
        question: "The simplest ketone is:",
        image: "",
        options: [
            "A. Methanal",
            "B. Propanone",
            "C. Ethanone",
            "D. Methanol"
        ],
        answer: "B",
        explanation: "Ketone requires carbonyl between two alkyl groups; propanone (acetone) is the smallest possible."
    },
    {
        topic: "Organic functional groups",
        question: "The simplest carboxylic acid is:",
        image: "",
        options: [
            "A. Methanal",
            "B. Methanoic acid",
            "C. Ethanol",
            "D. Propanone"
        ],
        answer: "B",
        explanation: "Formic acid/methanoic acid (\\( HCOOH \\)) is the simplest carboxylic acid."
    },
    {
        topic: "Organic functional groups",
        question: "Which hybridization applies to the oxygen in alcohols and ethers?",
        image: "",
        options: [
            "A. \\(sp\\)",
            "B. \\(sp^2\\)",
            "C. \\(sp^3\\)",
            "D. \\(sp^3d\\)"
        ],
        answer: "C",
        explanation: "Oxygen has four electron domains (two bonds + two lone pairs) → tetrahedral electron geometry → \\(sp^3\\)."
    },
    {
        topic: "Organic functional groups",
        question: "In the carboxyl group, the carbon atom has which hybridization?",
        image: "",
        options: [
            "A. \\(sp\\)",
            "B. \\(sp^2\\)",
            "C. \\(sp^3\\)",
            "D. \\(sp^3d\\)"
        ],
        answer: "B",
        explanation: "Three sigma bonds and one pi bond to oxygen → trigonal planar \\(sp^2\\)."
    },
    {
        topic: "Organic functional groups",
        question: "Which of these is a vicinal diol?",
        image: "",
        options: [
            "A. \\( HOCH_2CH_2OH \\)",
            "B. \\( HOCH_2CH_2CH_2OH \\)",
            "C. \\( CH_3CH(OH)CH_2OH \\)",
            "D. \\( CH_3C(OH)_2CH_3 \\)"
        ],
        answer: "A",
        explanation: "Vicinal diol has –OH groups on adjacent carbons; A is ethane-1,2-diol."
    },
    {
        topic: "Organic functional groups",
        question: "A gem-diol has hydroxyl groups on:",
        image: "",
        options: [
            "A. Adjacent carbons",
            "B. The same carbon",
            "C. Terminal carbons only",
            "D. Every second carbon"
        ],
        answer: "B",
        explanation: "Geminal = attached to one carbon; most are unstable and dehydrate to carbonyl compounds."
    },
    {
        topic: "Organic functional groups",
        question: "The prefix \"alkoxy-\" is used for naming:",
        image: "",
        options: [
            "A. Alcohols",
            "B. Ethers",
            "C. Aldehydes",
            "D. Ketones"
        ],
        answer: "B",
        explanation: "Ethers are often named as alkoxy derivatives of alkanes; e.g., \\( CH_3OCH_2CH_3 \\) = methoxyethane."
    },
    {
        topic: "Organic functional groups",
        question: "Which factor does NOT increase acidity of carboxylic acids?",
        image: "",
        options: [
            "A. Electron-withdrawing groups near –COOH",
            "B. Delocalization of negative charge",
            "C. Electron-donating alkyl groups",
            "D. Stabilization of carboxylate ion"
        ],
        answer: "C",
        explanation: "Electron-donating groups destabilize the carboxylate ion, decreasing acidity; electron-withdrawing groups increase acidity."
    },
    {
        topic: "Organic functional groups",
        question: "The order of acidity (strongest first) is:",
        image: "",
        options: [
            "A. Carboxylic acid > alcohol > ketone > alkane",
            "B. Alcohol > carboxylic acid > alkane > ketone",
            "C. Ketone > alcohol > carboxylic acid > alkane",
            "D. Alkane > alcohol > ketone > carboxylic acid"
        ],
        answer: "A",
        explanation: "Carboxylic acid acidity > alcohol > α-H of carbonyl > alkane C–H acidity."
    },
    {
        topic: "Organic functional groups",
        question: "Which compound can form hydrogen bonds with water but NOT with itself?",
        image: "",
        options: [
            "A. Ethanol",
            "B. Propanone",
            "C. Ethanoic acid",
            "D. Methanol"
        ],
        answer: "B",
        explanation: "Propanone oxygen accepts H-bonds from water but has no attached H to donate to another propanone molecule."
    },
    {
        topic: "Organic functional groups",
        question: "IUPAC rules require numbering the parent chain to:",
        image: "",
        options: [
            "A. Give the longest chain regardless of functional group",
            "B. Give the functional group the lowest possible number",
            "C. Start from the end closest to hydrogen atoms",
            "D. Always start from the left-hand side"
        ],
        answer: "B",
        explanation: "Functional group position takes priority over chain length or substituents when numbering."
    },
    {
        topic: "Organic functional groups",
        question: "The molecule \\( CH_3CH(OH)CHO \\) is named:",
        image: "",
        options: [
            "A. 2-Hydroxypropanal",
            "B. 2-Olpropanal",
            "C. 1-Hydroxypropanal",
            "D. Propan-2-ol-1-al"
        ],
        answer: "A",
        explanation: "Aldehyde has higher priority; –OH is substituent at C2 → 2-hydroxypropanal."
    },
    {
        topic: "Organic functional groups",
        question: "Which is NOT a characteristic of the carbonyl group?",
        image: "",
        options: [
            "A. Polar double bond",
            "B. Electrophilic carbonyl carbon",
            "C. Nucleophilic oxygen",
            "D. Non-polar and unreactive"
        ],
        answer: "D",
        explanation: "C=O is highly polar, making it reactive toward nucleophilic attack at carbon."
    },
    {
        topic: "Organic functional groups",
        question: "Nucleophilic attack on carbonyl compounds occurs at:",
        image: "",
        options: [
            "A. The oxygen atom",
            "B. The partially positive carbonyl carbon",
            "C. Alpha-hydrogens",
            "D. The C–C bond only"
        ],
        answer: "B",
        explanation: "Oxygen pulls electron density, leaving carbonyl carbon partially positive and susceptible to nucleophiles."
    },
    {
        topic: "Organic functional groups",
        question: "Keto-enol tautomerism is an example of:",
        image: "",
        options: [
            "A. Structural isomerism in rapid equilibrium",
            "B. Geometrical isomerism",
            "C. Optical isomerism",
            "D. Conformational isomerism"
        ],
        answer: "A",
        explanation: "Tautomers are rapidly interconverting structural isomers differing in proton position and double bond location."
    },
    {
        topic: "Organic functional groups",
        question: "The enol form contains which functional arrangement?",
        image: "",
        options: [
            "A. C=O and C–H",
            "B. C=C and –OH on adjacent carbon",
            "C. C≡C and –OH",
            "D. C–O–C and –OH"
        ],
        answer: "B",
        explanation: "Enol = alkene + alcohol: double bond between α-carbon and carbonyl carbon, with –OH on the former carbonyl oxygen."
    },
    {
        topic: "Organic functional groups",
        question: "Which compound exists primarily in the enol form?",
        image: "",
        options: [
            "A. Acetaldehyde",
            "B. Acetone",
            "C. Acetylacetone (β-diketone)",
            "D. Propanoic acid"
        ],
        answer: "C",
        explanation: "Intramolecular hydrogen bonding and conjugated double bonds stabilize the enol form of β-diketones far more than simple ketones."
    },
    {
        topic: "Organic functional groups",
        question: "Esters are derived from carboxylic acids by replacing –OH with:",
        image: "",
        options: [
            "A. –OR group",
            "B. –NH₂ group",
            "C. –Cl atom",
            "D. –H atom"
        ],
        answer: "A",
        explanation: "Ester structure: \\( RCOOR' \\); –OH replaced by alkoxy (–OR')."
    },
    {
        topic: "Organic functional groups",
        question: "Which functional group is most acidic?",
        image: "",
        options: [
            "A. Alcohol",
            "B. Phenol",
            "C. Carboxylic acid",
            "D. Ketone α-H"
        ],
        answer: "C",
        explanation: "Carboxylic acid pKa ~5; phenol ~10; alcohol ~16; ketone α-H ~20; resonance stabilization makes carboxylic acid most acidic."
    },
    {
        topic: "Organic functional groups",
        question: "In naming compounds with both ketone and aldehyde groups:",
        image: "",
        options: [
            "A. Aldehyde is suffix, ketone is \"oxo-\"",
            "B. Ketone is suffix, aldehyde is \"oxo-\"",
            "C. Both are suffixes",
            "D. Aldehyde is ignored"
        ],
        answer: "A",
        explanation: "Aldehyde has higher priority; ketone is indicated by \"oxo-\" prefix."
    },
    {
        topic: "Organic functional groups",
        question: "The molecule \\( CH_3COCH_2CHO \\) is named:",
        image: "",
        options: [
            "A. 3-Oxobutanal",
            "B. 2-Oxobutanal",
            "C. 3-Ketobutanal",
            "D. Butan-3-one-1-al"
        ],
        answer: "A",
        explanation: "Four carbons, aldehyde at C1; ketone at C3 → 3-oxobutanal."
    },
    {
        topic: "Organic functional groups",
        question: "Which statement about ethers and alcohols is CORRECT?",
        image: "",
        options: [
            "A. Ethers have higher boiling points than isomeric alcohols",
            "B. Alcohols have higher boiling points than isomeric ethers",
            "C. Both form identical hydrogen bonding networks",
            "D. Neither is soluble in water"
        ],
        answer: "B",
        explanation: "Alcohol –OH groups form strong intermolecular H-bonds; ethers cannot donate H-bonds, so alcohols have higher boiling points."
    },
    {
        topic: "Organic functional groups",
        question: "The term \"carbinol\" refers to:",
        image: "",
        options: [
            "A. Any ether",
            "B. The carbon bearing the –OH group in alcohols",
            "C. The carboxyl carbon",
            "D. The carbonyl carbon"
        ],
        answer: "B",
        explanation: "Carbinol carbon = the carbon atom directly attached to the hydroxyl group."
    },
    {
        topic: "Organic functional groups",
        question: "Which of the following shows correct classification?",
        image: "",
        options: [
            "A. \\( (CH_3)_3COH \\): tertiary alcohol",
            "B. \\( CH_3CH_2CH(OH)CH_3 \\): primary alcohol",
            "C. \\( CH_3OH \\): secondary alcohol",
            "D. \\( CH_3CH_2OH \\): tertiary alcohol"
        ],
        answer: "A",
        explanation: "tert-Butanol: –OH carbon attached to three methyl groups → 3° alcohol; others are misclassified."
    },
    {
        topic: "Organic functional groups",
        question: "The most important reason functional groups simplify organic chemistry is that:",
        image: "",
        options: [
            "A. All compounds have identical functional groups",
            "B. Similar functional groups undergo predictable reactions",
            "C. They make all compounds soluble in water",
            "D. They increase molecular mass uniformly"
        ],
        answer: "B",
        explanation: "Functional groups allow us to classify and predict reactivity without memorizing every molecule individually."
    },
    {
        topic: "Periodicity of elements",
        question: "Henry Moseley proposed that the fundamental property determining an element’s position in the periodic table is:",
        image: "",
        options: ["A. Atomic mass", "B. Atomic number", "C. Number of neutrons", "D. Melting point"],
        answer: "B",
        explanation: "Moseley’s work established that atomic number (nuclear charge) rather than atomic mass is the true basis for periodic arrangement, correcting earlier inconsistencies."
    },
    {
        topic: "Periodicity of elements",
        question: "The modern periodic law states that the properties of elements are a periodic function of their:",
        image: "",
        options: ["A. Atomic masses", "B. Atomic numbers", "C. Valence electrons", "D. Electronegativity"],
        answer: "B",
        explanation: "Periodic law restated: chemical and physical properties repeat in a regular pattern when elements are ordered by increasing atomic number."
    },
    {
        topic: "Periodicity of elements",
        question: "In the long-form periodic table, horizontal rows are called ____ and vertical columns are called ____:",
        image: "",
        options: ["A. Groups; periods", "B. Periods; groups", "C. Blocks; series", "D. Series; blocks"],
        answer: "B",
        explanation: "7 horizontal periods; 18 vertical groups numbered 1–18."
    },
    {
        topic: "Periodicity of elements",
        question: "How many elements are present in the first period of the periodic table?",
        image: "",
        options: ["A. 2", "B. 8", "C. 18", "D. 32"],
        answer: "A",
        explanation: "First period contains only hydrogen and helium, filling the 1s orbital."
    },
    {
        topic: "Periodicity of elements",
        question: "Which pair of periods each contain exactly 8 elements?",
        image: "",
        options: ["A. 1 and 2", "B. 2 and 3", "C. 3 and 4", "D. 4 and 5"],
        answer: "B",
        explanation: "Periods 2 and 3 fill s and p orbitals only, holding 8 elements each; later periods include d and f subshells."
    },
    {
        topic: "Periodicity of elements",
        question: "The sixth period contains how many elements?",
        image: "",
        options: ["A. 8", "B. 18", "C. 32", "D. 23"],
        answer: "C",
        explanation: "Period 6 includes lanthanides and fills s, p, d, and f orbitals for a total of 32 elements."
    },
    {
        topic: "Periodicity of elements",
        question: "Elements in the same vertical group show similar chemical properties primarily because they have:",
        image: "",
        options: ["A. Same number of electron shells", "B. Same number of valence electrons", "C. Same atomic size", "D. Same ionization energy"],
        answer: "B",
        explanation: "Valence electrons determine bonding and reactivity; identical valence configurations give similar chemical behaviour."
    },
    {
        topic: "Periodicity of elements",
        question: "Elements are classified into s, p, d, f blocks based on:",
        image: "",
        options: ["A. Period number", "B. Group number", "C. Subshell receiving the last electron", "D. Metallic character"],
        answer: "C",
        explanation: "Block assignment depends on which subshell (s, p, d, f) is being filled last in the electron configuration."
    },
    {
        topic: "Periodicity of elements",
        question: "Group 1 elements (except hydrogen) are collectively known as:",
        image: "",
        options: ["A. Alkaline earth metals", "B. Alkali metals", "C. Halogens", "D. Chalcogens"],
        answer: "B",
        explanation: "Group 1: alkali metals; Group 2: alkaline earth metals; Group 16: chalcogens; Group 17: halogens."
    },
    {
        topic: "Periodicity of elements",
        question: "Alkaline earth metals belong to which group?",
        image: "",
        options: ["A. Group 1", "B. Group 2", "C. Group 16", "D. Group 17"],
        answer: "B",
        explanation: "Group 2 elements have two valence electrons and form alkaline oxides in water."
    },
    {
        topic: "Periodicity of elements",
        question: "Chalcogens are found in which group?",
        image: "",
        options: ["A. Group 2", "B. Group 15", "C. Group 16", "D. Group 17"],
        answer: "C",
        explanation: "Group 16 elements (O, S, Se etc.) are called chalcogens (ore‑forming elements)."
    },
    {
        topic: "Periodicity of elements",
        question: "Halogens belong to group number:",
        image: "",
        options: ["A. 16", "B. 17", "C. 18", "D. 2"],
        answer: "B",
        explanation: "Group 17 elements have seven valence electrons and are highly reactive non‑metals."
    },
    {
        topic: "Periodicity of elements",
        question: "Elements of group 18 are best known as:",
        image: "",
        options: ["A. Alkaline earth metals", "B. Noble gases", "C. Transition metals", "D. Lanthanides"],
        answer: "B",
        explanation: "Group 18 have full valence shells and are chemically inert under standard conditions."
    },
    {
        topic: "Periodicity of elements",
        question: "Lanthanoids have atomic numbers ranging from:",
        image: "",
        options: ["A. 21 to 30", "B. 58 to 71", "C. 90 to 103", "D. 39 to 48"],
        answer: "B",
        explanation: "Lanthanides = 4f series (La–Lu); actinides = 5f series (Ac–Lr)."
    },
    {
        topic: "Periodicity of elements",
        question: "Actinoids are elements with atomic numbers:",
        image: "",
        options: ["A. 21–30", "B. 58–71", "C. 90–103", "D. 39–48"],
        answer: "C",
        explanation: "Actinides fill the 5f subshell and are all radioactive."
    },
    {
        topic: "Periodicity of elements",
        question: "Main group elements include groups:",
        image: "",
        options: ["A. 1–2 and 13–18", "B. 3–12 only", "C. 1–18", "D. Lanthanides only"],
        answer: "A",
        explanation: "s‑block (1–2) + p‑block (13–18) = main group elements; d‑block (3–12) are transition metals."
    },
    {
        topic: "Periodicity of elements",
        question: "Atomic radius is defined as half the internuclear distance between two:",
        image: "",
        options: ["A. Different atoms bonded together", "B. Identical atoms in a homonuclear diatomic molecule", "C. Ionic species", "D. Isolated atoms"],
        answer: "B",
        explanation: "Covalent radius = half the distance between nuclei of two identical atoms joined by a single bond."
    },
    {
        topic: "Periodicity of elements",
        question: "Across a period from left to right, atomic radius generally:",
        image: "",
        options: ["A. Increases", "B. Decreases", "C. Remains constant", "D. Becomes zero"],
        answer: "B",
        explanation: "Nuclear charge increases while electrons are added to the same shell; greater attraction pulls electrons closer."
    },
    {
        topic: "Periodicity of elements",
        question: "Down a group, atomic radius generally:",
        image: "",
        options: ["A. Decreases", "B. Increases", "C. Stays the same", "D. Doubles each period"],
        answer: "B",
        explanation: "New electron shells are added at each step, outweighing increased nuclear attraction."
    },
    {
        topic: "Periodicity of elements",
        question: "The largest atomic radius in any period belongs to the:",
        image: "",
        options: ["A. Noble gas", "B. Alkali metal (Group 1)", "C. Halogen", "D. Alkaline earth metal"],
        answer: "B",
        explanation: "Group 1 elements have the lowest effective nuclear charge in their period and largest size."
    },
    {
        topic: "Periodicity of elements",
        question: "A cation is always ____ than its parent neutral atom:",
        image: "",
        options: ["A. Larger", "B. Smaller", "C. Equal size", "D. Unpredictable"],
        answer: "B",
        explanation: "Loss of outer electrons reduces electron‑electron repulsion and increases effective nuclear charge per remaining electron."
    },
    {
        topic: "Periodicity of elements",
        question: "An anion is always ____ than its parent neutral atom:",
        image: "",
        options: ["A. Smaller", "B. Larger", "C. Equal size", "D. Half the size"],
        answer: "B",
        explanation: "Gaining electrons increases repulsion in the outer shell; same nuclear charge now holds more electrons, expanding the cloud."
    },
    {
        topic: "Periodicity of elements",
        question: "Which set is correctly ordered from smallest to largest radius?",
        image: "",
        options: ["A. \\( Na < Na^+ < Cl^- \\)", "B. \\( Na^+ < Na < Cl^- \\)", "C. \\( Cl^- < Na < Na^+ \\)", "D. \\( Na^+ < Cl^- < Na \\)"],
        answer: "B",
        explanation: "Cation < neutral < isoelectronic anion; \\( Na^+ \\) has lost a shell, \\( Cl^- \\) has extra electron repulsion."
    },
    {
        topic: "Periodicity of elements",
        question: "Ionization energy is defined as the energy required to:",
        image: "",
        options: ["A. Add one electron to an atom", "B. Remove the most loosely bound electron from an isolated gaseous atom", "C. Remove all electrons from an atom", "D. Form an anion"],
        answer: "B",
        explanation: "First ionization enthalpy: \\( M_{(g)} + IE \\to M^+_{(g)} + e^- \\), measured in kJ/mol."
    },
    {
        topic: "Periodicity of elements",
        question: "Across a period, ionization energy generally:",
        image: "",
        options: ["A. Decreases", "B. Increases", "C. Remains constant", "D. Drops to zero"],
        answer: "B",
        explanation: "Increasing nuclear charge holds electrons more tightly; exceptions occur for half‑filled and fully‑filled subshells."
    },
    {
        topic: "Periodicity of elements",
        question: "Down a group, ionization energy generally:",
        image: "",
        options: ["A. Increases", "B. Decreases", "C. Stays constant", "D. Doubles"],
        answer: "B",
        explanation: "Atomic size increases; outer electrons are farther from the nucleus and easier to remove."
    },
    {
        topic: "Periodicity of elements",
        question: "Electronegativity is best defined as the ability of an atom in a bond to:",
        image: "",
        options: ["A. Donate electrons", "B. Attract shared electron pairs toward itself", "C. Gain electrons as free ions", "D. Lose valence electrons"],
        answer: "B",
        explanation: "Linus Pauling’s scale measures relative attraction for bonding electrons."
    },
    {
        topic: "Periodicity of elements",
        question: "The most electronegative element on the Pauling scale is:",
        image: "",
        options: ["A. Oxygen", "B. Fluorine", "C. Chlorine", "D. Caesium"],
        answer: "B",
        explanation: "Fluorine = 4.0; caesium is the least electronegative stable element."
    },
    {
        topic: "Periodicity of elements",
        question: "Electronegativity generally ____ across a period and ____ down a group:",
        image: "",
        options: ["A. Increases; decreases", "B. Decreases; increases", "C. Increases; increases", "D. Decreases; decreases"],
        answer: "A",
        explanation: "Smaller atoms with higher nuclear charge attract electrons more strongly; larger atoms down the group attract less."
    },
    {
        topic: "Periodicity of elements",
        question: "Electron affinity is the energy change when:",
        image: "",
        options: ["A. An electron is removed from an atom", "B. An electron is added to a neutral gaseous atom", "C. A cation loses charge", "D. A bond is broken"],
        answer: "B",
        explanation: "Process: \\( X_{(g)} + e^- \\to X^-_{(g)} \\); negative value = energy released."
    },
    {
        topic: "Periodicity of elements",
        question: "Compared to fluorine, chlorine has a more negative electron affinity because:",
        image: "",
        options: ["A. Chlorine is more electronegative", "B. Small F atom causes extra electron repulsion", "C. Chlorine has larger nuclear charge", "D. Fluorine is a gas"],
        answer: "B",
        explanation: "Fluorine’s compact 2p subshell creates high repulsion for the incoming electron, lowering affinity compared to Cl."
    },
    {
        topic: "Periodicity of elements",
        question: "Electron affinity generally becomes more negative across a period because:",
        image: "",
        options: ["A. Atomic size increases", "B. Nuclear attraction increases and size decreases", "C. Shielding increases sharply", "D. Noble gases are included"],
        answer: "B",
        explanation: "Smaller atoms with higher charge better stabilize an added electron."
    },
    {
        topic: "Periodicity of elements",
        question: "Which of the following has the highest first ionization energy?",
        image: "",
        options: ["A. Li", "B. Be", "C. B", "D. C"],
        answer: "B",
        explanation: "Be has fully‑filled 2s² configuration, giving extra stability and higher IE than B."
    },
    {
        topic: "Periodicity of elements",
        question: "Which element has the lowest first ionization energy?",
        image: "",
        options: ["A. F", "B. Li", "C. Cs", "D. He"],
        answer: "C",
        explanation: "Caesium is largest and least tightly bound; loses an electron most easily."
    },
    {
        topic: "Periodicity of elements",
        question: "Metallic character ____ across a period and ____ down a group:",
        image: "",
        options: ["A. Increases; decreases", "B. Decreases; increases", "C. Increases; increases", "D. Decreases; decreases"],
        answer: "B",
        explanation: "Metals lose electrons easily; larger atoms with low IE are more metallic."
    },
    {
        topic: "Periodicity of elements",
        question: "Non‑metallic character is highest in which region?",
        image: "",
        options: ["A. Bottom left", "B. Top right", "C. Centre", "D. Lanthanide series"],
        answer: "B",
        explanation: "High electronegativity and small size favour non‑metallic behaviour."
    },
    {
        topic: "Periodicity of elements",
        question: "The correct order of atomic radius is:",
        image: "",
        options: ["A. \\( Li > Be > B > C \\)", "B. \\( C > B > Be > Li \\)", "C. \\( Li > B > Be > C \\)", "D. \\( Be > Li > C > B \\)"],
        answer: "A",
        explanation: "Across period 2, size decreases with increasing atomic number."
    },
    {
        topic: "Periodicity of elements",
        question: "Which property has no regular repeating trend in the periodic table?",
        image: "",
        options: ["A. Ionization energy", "B. Atomic number", "C. Atomic mass", "D. Electronegativity"],
        answer: "C",
        explanation: "Atomic mass increases but does not follow a smooth periodic repetition; atomic number increases strictly."
    },
    {
        topic: "Periodicity of elements",
        question: "The seventh period is described as:",
        image: "",
        options: ["A. Complete with 18 elements", "B. Complete with 32 elements", "C. Incomplete with 23 elements originally", "D. Only s‑block elements"],
        answer: "C",
        explanation: "Originally noted as incomplete; now formally complete but historically described as having 23 known elements when the table was formulated."
    },
    {
        topic: "Periodicity of elements",
        question: "Isoelectronic species have the same number of:",
        image: "",
        options: ["A. Protons", "B. Neutrons", "C. Electrons", "D. Nucleons"],
        answer: "C",
        explanation: "Same total electrons but different nuclear charge; e.g., \\( Na^+ \\), \\( Mg^{2+} \\), \\( O^{2-} \\)."
    },
    {
        topic: "Periodicity of elements",
        question: "Among isoelectronic ions, ionic radius decreases with increasing:",
        image: "",
        options: ["A. Atomic number / nuclear charge", "B. Number of electrons", "C. Mass number", "D. Covalent radius"],
        answer: "A",
        explanation: "Higher nuclear charge pulls the same number of electrons closer."
    },
    {
        topic: "Periodicity of elements",
        question: "Which isoelectronic ion is largest?",
        image: "",
        options: ["A. \\( N^{3-} \\)", "B. \\( O^{2-} \\)", "C. \\( F^- \\)", "D. \\( Na^+ \\)"],
        answer: "A",
        explanation: "Lowest nuclear charge for 10 electrons → weakest attraction → largest radius."
    },
    {
        topic: "Periodicity of elements",
        question: "The Pauling electronegativity scale assigns which element a reference value of 2.20?",
        image: "",
        options: ["A. Oxygen", "B. Hydrogen", "C. Carbon", "D. Nitrogen"],
        answer: "B",
        explanation: "Hydrogen is the reference standard against which all other values are measured."
    },
    {
        topic: "Periodicity of elements",
        question: "A large electronegativity difference between two atoms results in:",
        image: "",
        options: ["A. Pure covalent bond", "B. Ionic character", "C. Zero polarity", "D. Metallic bonding"],
        answer: "B",
        explanation: "ΔEN > ~1.7–2.0 leads to significant electron transfer and ionic character."
    },
    {
        topic: "Periodicity of elements",
        question: "Zero electronegativity difference indicates:",
        image: "",
        options: ["A. Ionic bond", "B. Pure non‑polar covalent bond", "C. Polar covalent bond", "D. Metallic bond"],
        answer: "B",
        explanation: "Electron pair shared equally, no charge separation."
    },
    {
        topic: "Periodicity of elements",
        question: "The energy for the process \\( Cl_{(g)} + e^- \\to Cl^-_{(g)} \\) is:",
        image: "",
        options: ["A. Ionization energy", "B. Electron affinity", "C. Lattice energy", "D. Bond energy"],
        answer: "B",
        explanation: "Direct definition of electron affinity for chlorine, value ~ −349 kJ/mol."
    },
    {
        topic: "Periodicity of elements",
        question: "Successive ionization energies of an element always:",
        image: "",
        options: ["A. Decrease", "B. Increase", "C. Stay constant", "D. Equal each other"],
        answer: "B",
        explanation: "Each subsequent electron is removed from a more positively charged ion, requiring more energy."
    },
    {
        topic: "Periodicity of elements",
        question: "A large jump between second and third ionization energy suggests an element with how many valence electrons?",
        image: "",
        options: ["A. 1", "B. 2", "C. 3", "D. 4"],
        answer: "B",
        explanation: "After losing two valence electrons, the third electron comes from a much lower, stable shell."
    },
    {
        topic: "Periodicity of elements",
        question: "Which element shows anomalous higher ionization energy compared to its neighbour?",
        image: "",
        options: ["A. O > N", "B. N > O", "C. B > Be", "D. Na > Mg"],
        answer: "B",
        explanation: "Nitrogen has stable half‑filled 2p³ configuration; oxygen has paired electrons with extra repulsion."
    },
    {
        topic: "Periodicity of elements",
        question: "The least electronegative element is:",
        image: "",
        options: ["A. Fluorine", "B. Lithium", "C. Caesium", "D. Francium"],
        answer: "C",
        explanation: "Caesium is the least electronegative stable element; francium is radioactive and excluded."
    },
    {
        topic: "Periodicity of elements",
        question: "Which group contains only elements with one valence electron?",
        image: "",
        options: ["A. Group 1", "B. Group 2", "C. Group 17", "D. Group 18"],
        answer: "A",
        explanation: "ns¹ configuration → one valence electron."
    },
    {
        topic: "Periodicity of elements",
        question: "Elements with ns²np⁵ valence configuration belong to:",
        image: "",
        options: ["A. Alkali metals", "B. Halogens", "C. Chalcogens", "D. Noble gases"],
        answer: "B",
        explanation: "7 valence electrons → Group 17."
    },
    {
        topic: "Periodicity of elements",
        question: "Elements with ns²np⁶ (except He) belong to:",
        image: "",
        options: ["A. Group 2", "B. Group 16", "C. Group 18", "D. Transition metals"],
        answer: "C",
        explanation: "Full valence shell → noble gases."
    },
    {
        topic: "Periodicity of elements",
        question: "The s‑block consists of groups:",
        image: "",
        options: ["A. 1 and 2", "B. 13–18", "C. 3–12", "D. Lanthanides only"],
        answer: "A",
        explanation: "Last electron enters ns orbital."
    },
    {
        topic: "Periodicity of elements",
        question: "The p‑block starts at group number:",
        image: "",
        options: ["A. 2", "B. 13", "C. 3", "D. 18"],
        answer: "B",
        explanation: "ns²np¹ begins at group 13."
    },
    {
        topic: "Periodicity of elements",
        question: "d‑block elements have last electron entering:",
        image: "",
        options: ["A. ns", "B. np", "C. (n‑1)d", "D. (n‑2)f"],
        answer: "C",
        explanation: "Transition metals fill the penultimate d‑subshell."
    },
    {
        topic: "Periodicity of elements",
        question: "Lanthanides and actinides belong to which block?",
        image: "",
        options: ["A. s‑block", "B. p‑block", "C. d‑block", "D. f‑block"],
        answer: "D",
        explanation: "Last electron enters the ante‑penultimate f‑subshell."
    },
    {
        topic: "Periodicity of elements",
        question: "Which statement about atomic radii is TRUE?",
        image: "",
        options: ["A. Noble gases have smaller radii than halogens", "B. Metallic radii are generally larger than covalent radii for the same element", "C. Size increases across a period", "D. Anions are smaller than cations"],
        answer: "B",
        explanation: "Metallic bonding involves less overlap than covalent bonding; measured radius is larger."
    },
    {
        topic: "Periodicity of elements",
        question: "The most negative electron affinity in period 3 is shown by:",
        image: "",
        options: ["A. Na", "B. Cl", "C. Ar", "D. P"],
        answer: "B",
        explanation: "Chlorine strongly attracts an electron to complete its octet; argon has zero affinity."
    },
    {
        topic: "Periodicity of elements",
        question: "Ionization energy of noble gases is very high because:",
        image: "",
        options: ["A. They are gases", "B. They have fully filled stable shells", "C. They have large size", "D. They have low nuclear charge"],
        answer: "B",
        explanation: "Removing an electron breaks a highly stable configuration."
    },
    {
        topic: "Periodicity of elements",
        question: "Which property is NOT periodic?",
        image: "",
        options: ["A. Valence", "B. Oxidation state", "C. Total number of neutrons", "D. Electronegativity"],
        answer: "C",
        explanation: "Neutron count varies with isotopes and does not follow strict periodic recurrence."
    },
    {
        topic: "Periodicity of elements",
        question: "Mendeleev’s table was based on ____; modern table on ____:",
        image: "",
        options: ["A. Atomic mass; atomic number", "B. Atomic number; atomic mass", "C. Density; volume", "D. Valence; electronegativity"],
        answer: "A",
        explanation: "Moseley corrected the basis from mass to nuclear charge."
    },
    {
        topic: "Periodicity of elements",
        question: "Effective nuclear charge ____ across a period:",
        image: "",
        options: ["A. Increases", "B. Decreases", "C. Remains zero", "D. Equals zero"],
        answer: "A",
        explanation: "Increasing protons + poor shielding in same shell → higher pull on outer electrons."
    },
    {
        topic: "Periodicity of elements",
        question: "Shielding effect ____ down a group:",
        image: "",
        options: ["A. Increases", "B. Decreases", "C. Stops", "D. Becomes negative"],
        answer: "A",
        explanation: "More inner shells screen valence electrons from the nucleus."
    },
    {
        topic: "Periodicity of elements",
        question: "Which element has the highest electronegativity in period 2?",
        image: "",
        options: ["A. N", "B. O", "C. F", "D. Ne"],
        answer: "C",
        explanation: "Fluorine is the most electronegative element overall."
    },
    {
        topic: "Periodicity of elements",
        question: "The correct order of electron affinity (most negative first):",
        image: "",
        options: ["A. Cl > F > Br > I", "B. F > Cl > Br > I", "C. I > Br > Cl > F", "D. Br > Cl > F > I"],
        answer: "A",
        explanation: "Fluorine’s small size causes electron‑electron repulsion, making its affinity less negative than chlorine."
    },
    {
        topic: "Periodicity of elements",
        question: "The energy change for \\( Mg_{(g)} \\to Mg^{2+}_{(g)} + 2e^- \\) is:",
        image: "",
        options: ["A. First IE only", "B. Sum of first and second IE", "C. Electron affinity", "D. Lattice energy"],
        answer: "B",
        explanation: "Removing two electrons requires both successive ionization energies."
    },
    {
        topic: "Periodicity of elements",
        question: "Which element forms the most basic oxide?",
        image: "",
        options: ["A. Na", "B. Mg", "C. Al", "D. S"],
        answer: "A",
        explanation: "Strongest metals form most basic oxides; alkali metals are most metallic."
    },
    {
        topic: "Periodicity of elements",
        question: "Acidic character of oxides ____ across a period:",
        image: "",
        options: ["A. Increases", "B. Decreases", "C. Stays same", "D. Becomes zero"],
        answer: "A",
        explanation: "Non‑metals form acidic oxides; increasing non‑metallic character raises acidity."
    },
    {
        topic: "Periodicity of elements",
        question: "The only non‑metal in group 1 is:",
        image: "",
        options: ["A. Li", "B. H", "C. Na", "D. K"],
        answer: "B",
        explanation: "Hydrogen is unique; all other group 1 elements are alkali metals."
    },
    {
        topic: "Periodicity of elements",
        question: "Which period contains only s‑block elements?",
        image: "",
        options: ["A. Period 1", "B. Period 2", "C. Period 3", "D. Period 4"],
        answer: "A",
        explanation: "Only 1s orbital filled; no p‑orbitals exist at n=1."
    },
    {
        topic: "Periodicity of elements",
        question: "The longest period in the complete modern table is:",
        image: "",
        options: ["A. Period 4", "B. Period 5", "C. Period 6", "D. Period 7"],
        answer: "D",
        explanation: "Period 7 is now complete with 32 elements, matching period 6."
    },
    {
        topic: "Periodicity of elements",
        question: "Which ion has the largest radius?",
        image: "",
        options: ["A. \\( F^- \\)", "B. \\( Cl^- \\)", "C. \\( Br^- \\)", "D. \\( I^- \\)"],
        answer: "D",
        explanation: "Size increases down group 17 as shells are added."
    },
    {
        topic: "Periodicity of elements",
        question: "The statement “properties repeat with atomic number” is known as:",
        image: "",
        options: ["A. Law of octaves", "B. Periodic law", "C. Hund’s rule", "D. Aufbau principle"],
        answer: "B",
        explanation: "The defining principle of the modern periodic table."
    },
    {
        topic: "Periodicity of elements",
        question: "Which property is correctly matched?",
        image: "",
        options: ["A. Ionization energy – releases energy", "B. Electron affinity – removes electron", "C. Electronegativity – attracts shared electrons", "D. Atomic radius – nuclear size"],
        answer: "C",
        explanation: "Electronegativity is the attraction for bonding electron pairs."
    },
    {
        topic: "Periodicity of elements",
        question: "Which of the following is NOT a periodic property?",
        image: "",
        options: ["A. Melting point", "B. Atomic radius", "C. Number of isotopes", "D. Oxidation state"],
        answer: "C",
        explanation: "Isotope count varies randomly and does not follow periodic trends."
    },
    {
        topic: "Periodicity of elements",
        question: "The most stable oxidation state of alkali metals is:",
        image: "",
        options: ["A. +1", "B. +2", "C. −1", "D. 0"],
        answer: "A",
        explanation: "Lose one valence electron to attain noble gas configuration."
    },
    {
        topic: "Periodicity of elements",
        question: "Which element has the highest reducing power?",
        image: "",
        options: ["A. Li", "B. Na", "C. K", "D. Cs"],
        answer: "A",
        explanation: "Lithium has highest hydration energy and strongest reducing agent in aqueous solution despite larger atomic size down the group."
    },
    {
        topic: "Periodicity of elements",
        question: "Oxidising power of halogens ____ down the group:",
        image: "",
        options: ["A. Increases", "B. Decreases", "C. Remains same", "D. Doubles"],
        answer: "B",
        explanation: "Fluorine is strongest oxidiser; ability to gain electrons decreases with size."
    },
    {
        topic: "Periodicity of elements",
        question: "The number of valence electrons in group 15 elements is:",
        image: "",
        options: ["A. 2", "B. 5", "C. 6", "D. 7"],
        answer: "B",
        explanation: "ns²np³ configuration → 5 valence electrons."
    },
    {
        topic: "Periodicity of elements",
        question: "Which element exhibits maximum catenation?",
        image: "",
        options: ["A. Oxygen", "B. Carbon", "C. Silicon", "D. Sulphur"],
        answer: "B",
        explanation: "Small atomic size and strong C–C bonds allow extensive chain formation."
    },
    {
        topic: "Periodicity of elements",
        question: "In the periodic table, metals are located mainly:",
        image: "",
        options: ["A. Top right", "B. Left and centre", "C. Only in f‑block", "D. Only in p‑block"],
        answer: "B",
        explanation: "Metallic character increases down and to the left."
    },
    {
        topic: "Periodicity of elements",
        question: "The transition elements are characterised by variable oxidation states because:",
        image: "",
        options: ["A. They have large size", "B. (n‑1)d and ns energies are similar", "C. They are all radioactive", "D. They have high melting points"],
        answer: "B",
        explanation: "Close energy levels allow participation of both ns and d electrons in bonding."
    },
    {
        topic: "Periodicity of elements",
        question: "Which element is a metalloid?",
        image: "",
        options: ["A. Na", "B. Si", "C. F", "D. Fe"],
        answer: "B",
        explanation: "Silicon shows properties intermediate between metals and non‑metals."
    },
    {
        topic: "Periodicity of elements",
        question: "The highest electronegativity difference is found between:",
        image: "",
        options: ["A. H and Cl", "B. Cs and F", "C. Na and Cl", "D. C and O"],
        answer: "B",
        explanation: "Cs (least EN) + F (most EN) gives maximum ΔEN."
    },
    {
        topic: "Periodicity of elements",
        question: "Moseley’s law relates frequency of X‑rays to:",
        image: "",
        options: ["A. Atomic mass", "B. Square of atomic number", "C. Cube root of mass", "D. Density"],
        answer: "B",
        explanation: "√ν = a(Z−b), proving atomic number is the fundamental property."
    },
    {
        topic: "Periodicity of elements",
        question: "An element with configuration [Ar] 4s¹ 3d⁵ belongs to which group?",
        image: "",
        options: ["A. Group 1", "B. Group 6", "C. Group 5", "D. Group 7"],
        answer: "B",
        explanation: "Sum of ns + (n‑1)d electrons = 6 → group 6."
    },
    {
        topic: "Periodicity of elements",
        question: "Which of the following is INCORRECT regarding periodic trends?",
        image: "",
        options: ["A. IE: N > O", "B. EN: F > O > N", "C. Atomic size: Li > Be > B", "D. EA: F > Cl"],
        answer: "D",
        explanation: "Electron affinity of Cl is more negative than F due to size effects."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "The choice of purification method for an organic compound primarily depends on:",
        image: "",
        options: [
            "A. Only the cost of solvents",
            "B. Nature of the substance and type of impurities present",
            "C. Only the molecular weight of the compound",
            "D. The availability of glassware"
        ],
        answer: "B",
        explanation: "Purification methods are selected based on whether the compound is solid/liquid, its thermal stability, solubility differences, volatility, and the nature of impurities."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Which is the most common method used to purify organic solids?",
        image: "",
        options: [
            "A. Simple distillation",
            "B. Simple crystallization",
            "C. Sublimation",
            "D. Chromatography"
        ],
        answer: "B",
        explanation: "Simple crystallization is the standard method for organic solids, relying on solubility differences at varying temperatures."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Which of the following is NOT a desirable property of a solvent used for crystallization?",
        image: "",
        options: [
            "A. Dissolves more solute at higher temperature than at room temperature",
            "B. Reacts chemically with the compound to be purified",
            "C. Impurities remain dissolved or are insoluble",
            "D. Is not highly flammable"
        ],
        answer: "B",
        explanation: "A suitable solvent must not react with the target compound; reaction would destroy or alter the substance being purified."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Fractional crystallization separates components based on differences in:",
        image: "",
        options: [
            "A. Boiling points",
            "B. Solubility",
            "C. Volatility",
            "D. Adsorption affinity"
        ],
        answer: "B",
        explanation: "Components with different solubilities crystallize sequentially when a hot saturated solution is cooled; the less soluble component crystallizes first."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Sublimation is best described as the direct conversion of:",
        image: "",
        options: [
            "A. Solid → Liquid → Gas",
            "B. Solid → Gas without liquid phase",
            "C. Gas → Solid directly",
            "D. Liquid → Gas directly"
        ],
        answer: "B",
        explanation: "Sublimation is the process where a solid turns directly into vapor without passing through the liquid state, and is used to separate sublimable solids from non‑sublimable ones."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "In the sublimation setup, the inverted funnel is kept cool to:",
        image: "",
        options: [
            "A. Prevent vapor formation",
            "B. Hasten solidification of vapors back into pure solid",
            "C. Increase the boiling point",
            "D. Avoid combustion"
        ],
        answer: "B",
        explanation: "Cooling the funnel allows the sublimed vapors to condense and solidify on its inner surface, facilitating collection of the pure compound."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Simple distillation is used to purify liquids that:",
        image: "",
        options: [
            "A. Decompose below their boiling point",
            "B. Have large differences in boiling point and contain non‑volatile impurities",
            "C. Have boiling points differing by less than 10°C",
            "D. Are miscible with water"
        ],
        answer: "B",
        explanation: "Simple distillation works when liquids boil without decomposition and have sufficiently different boiling points; volatile component vaporizes, condenses, and is collected."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "A fractionating column is essential in fractional distillation because it:",
        image: "",
        options: [
            "A. Lowers the boiling point of the mixture",
            "B. Provides repeated vaporization‑condensation cycles to separate close‑boiling liquids",
            "C. Increases the pressure inside the flask",
            "D. Prevents loss of solvent"
        ],
        answer: "B",
        explanation: "The fractionating column with packing allows multiple equilibration steps; lower‑boiling vapors rise first, while higher‑boiling fractions condense and return, achieving separation of liquids with similar boiling points."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Distillation under reduced pressure (vacuum distillation) is used for liquids that:",
        image: "",
        options: [
            "A. Have very low boiling points",
            "B. Decompose at or below their normal boiling point",
            "C. Are immiscible with water",
            "D. Form azeotropes"
        ],
        answer: "B",
        explanation: "Lowering pressure reduces boiling point, allowing distillation at temperatures below the decomposition temperature of the compound."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "The principle behind vacuum distillation is that boiling point of a liquid:",
        image: "",
        options: [
            "A. Decreases with decreasing external pressure",
            "B. Increases with decreasing external pressure",
            "C. Is independent of pressure",
            "D. Doubles when pressure is halved"
        ],
        answer: "A",
        explanation: "Boiling occurs when vapor pressure equals external pressure; reducing pressure lowers the temperature required for boiling."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Steam distillation relies on the relationship: Total pressure =",
        image: "",
        options: [
            "A. Atmospheric pressure minus vapor pressure of liquid",
            "B. Aqueous tension + vapor pressure of liquid components",
            "C. Vapor pressure of water only",
            "D. Sum of boiling points of components"
        ],
        answer: "B",
        explanation: "When steam is passed, total pressure equals atmospheric pressure, so the organic component boils at a lower temperature because its vapor pressure plus water’s vapor pressure reaches atmospheric pressure."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Steam distillation is typically used for compounds that are:",
        image: "",
        options: [
            "A. Highly soluble in water and volatile",
            "B. Immiscible with water and volatile in steam",
            "C. Decompose easily at all temperatures",
            "D. Non‑volatile and ionic"
        ],
        answer: "B",
        explanation: "The method works for water‑insoluble compounds that vaporize with steam without decomposition; examples include essential oils."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "An azeotropic mixture is one that:",
        image: "",
        options: [
            "A. Boils at constant temperature with identical vapor and liquid composition",
            "B. Can be completely separated by fractional distillation",
            "C. Contains only one component",
            "D. Dissolves all organic solvents"
        ],
        answer: "A",
        explanation: "Azeotropes have fixed boiling points where vapor and liquid have the same composition; simple/fractional distillation cannot separate them."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "The ethanol‑water azeotrope boils at ____ with composition ____:",
        image: "",
        options: [
            "A. 100°C; 50:50",
            "B. 78.13°C; 95.87% ethanol, 4.13% water",
            "C. 78.3°C; pure ethanol",
            "D. 100°C; pure water"
        ],
        answer: "B",
        explanation: "The common rectified spirit azeotrope boils at 78.13°C and contains 95.87% ethanol and 4.13% water by mass."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "To break an ethanol‑water azeotrope, a third component such as ____ is added:",
        image: "",
        options: [
            "A. Water",
            "B. Diethyl ether or benzene",
            "C. Sodium chloride",
            "D. Hydrochloric acid"
        ],
        answer: "B",
        explanation: "Dehydrating agents like benzene or ether alter partial pressures, allowing separation of pure ethanol by azeotropic distillation."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "The term chromatography originates from Greek words meaning:",
        image: "",
        options: [
            "A. Separation and liquid",
            "B. Color and writing",
            "C. Mixture and movement",
            "D. Stationary and moving"
        ],
        answer: "B",
        explanation: "Chroma = color; graphy = writing; first used to separate colored plant pigments by Tswett in 1906."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "The fundamental principle of chromatography is based on differences in:",
        image: "",
        options: [
            "A. Solubility in water",
            "B. Rates of movement through stationary phase under mobile phase flow",
            "C. Boiling points",
            "D. Melting points"
        ],
        answer: "B",
        explanation: "Components distribute differently between stationary phase (solid/liquid) and mobile phase (liquid/gas), leading to different migration rates."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Adsorption chromatography relies on differing degrees of:",
        image: "",
        options: [
            "A. Solubility in the mobile phase",
            "B. Adsorption onto a solid stationary phase",
            "C. Volatility of components",
            "D. Ionic charge of solutes"
        ],
        answer: "B",
        explanation: "Components adsorb with different strengths onto adsorbents like silica gel or alumina; less strongly adsorbed components move faster with the mobile phase."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Column chromatography uses which common adsorbents?",
        image: "",
        options: [
            "A. Silica gel or alumina",
            "B. Sodium chloride or sugar",
            "C. Water or ethanol",
            "D. Glass wool or sand only"
        ],
        answer: "A",
        explanation: "Silica gel and alumina are widely used stationary phases with high surface area and selective adsorption properties."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "In column chromatography, the component with highest affinity for the stationary phase will:",
        image: "",
        options: [
            "A. Elute first",
            "B. Adsorb near the top and elute last",
            "C. Pass through unchanged",
            "D. Not be retained at all"
        ],
        answer: "B",
        explanation: "Stronger interaction with stationary phase slows movement; such components remain adsorbed longer and are eluted later."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Partition chromatography separates based on differences in:",
        image: "",
        options: [
            "A. Adsorption strength",
            "B. Solubility between two immiscible phases",
            "C. Volatility",
            "D. Particle size"
        ],
        answer: "B",
        explanation: "Components partition differently between a liquid stationary phase and a liquid/gas mobile phase according to their distribution coefficients."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Which is NOT a type of adsorption chromatography?",
        image: "",
        options: [
            "A. Column chromatography",
            "B. Thin‑layer chromatography",
            "C. Paper chromatography",
            "D. Gas‑liquid chromatography"
        ],
        answer: "D",
        explanation: "Gas‑liquid chromatography is a form of partition chromatography; column and TLC are adsorption‑based."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "The solvent used to wash components through a chromatographic column is called:",
        image: "",
        options: [
            "A. Eluant",
            "B. Precipitant",
            "C. Solute",
            "D. Stationary phase"
        ],
        answer: "A",
        explanation: "Eluant is the mobile phase solvent that displaces adsorbed components and carries them out of the column."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Which method is best suited to separate naphthalene from sodium chloride?",
        image: "",
        options: [
            "A. Simple distillation",
            "B. Sublimation",
            "C. Fractional crystallization",
            "D. Steam distillation"
        ],
        answer: "B",
        explanation: "Naphthalene sublimes readily; sodium chloride does not, so heating separates them effectively."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Separation of benzene (b.p. 80°C) and toluene (b.p. 110°C) requires:",
        image: "",
        options: [
            "A. Simple distillation",
            "B. Fractional distillation",
            "C. Sublimation",
            "D. Vacuum distillation"
        ],
        answer: "B",
        explanation: "A ~30°C difference is relatively close; repeated vaporization‑condensation in a fractionating column achieves clean separation."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Glycerol decomposes at its boiling point; which method purifies it?",
        image: "",
        options: [
            "A. Steam distillation",
            "B. Vacuum distillation",
            "C. Simple distillation",
            "D. Crystallization"
        ],
        answer: "B",
        explanation: "Reducing pressure lowers boiling point below decomposition temperature, enabling purification."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Essential oils are best isolated by:",
        image: "",
        options: [
            "A. Steam distillation",
            "B. Fractional crystallization",
            "C. Sublimation",
            "D. Azeotropic distillation"
        ],
        answer: "A",
        explanation: "Essential oils are volatile, water‑insoluble, and heat‑sensitive; steam distillation preserves them."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Which solvent pair is commonly used for crystallization?",
        image: "",
        options: [
            "A. Water and petroleum ether",
            "B. Water and alcohol",
            "C. Benzene and mercury",
            "D. Ether and liquid nitrogen"
        ],
        answer: "B",
        explanation: "Water and alcohol are miscible and widely used because they offer tunable solubility and low reactivity."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "The mother liquor in crystallization refers to:",
        image: "",
        options: [
            "A. Pure solvent",
            "B. Saturated solution remaining after crystals form",
            "C. The undissolved impurities",
            "D. The solid precipitate"
        ],
        answer: "B",
        explanation: "Mother liquor retains soluble impurities and more soluble components; further crystallization can recover additional product."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Repeated crystallization is necessary when:",
        image: "",
        options: [
            "A. Solvent is too expensive",
            "B. Impurities have similar solubility to the desired compound",
            "C. The compound is volatile",
            "D. The compound is ionic"
        ],
        answer: "B",
        explanation: "Multiple cycles progressively reduce impurity levels when solubility differences are small."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Which factor increases efficiency of a fractionating column?",
        image: "",
        options: [
            "A. Shorter length",
            "B. Packing material with high surface area",
            "C. Higher boiling point of mixture",
            "D. Lower flow rate only"
        ],
        answer: "B",
        explanation: "Packing like glass beads or steel wool increases surface area for repeated vapor‑liquid equilibria."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "In steam distillation, the mixture boils when sum of vapor pressures equals:",
        image: "",
        options: [
            "A. Zero",
            "B. Atmospheric pressure",
            "C. Half atmospheric pressure",
            "D. Twice atmospheric pressure"
        ],
        answer: "B",
        explanation: "Dalton’s law applies: total vapor pressure = p_water + p_organic = atmospheric pressure."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Vacuum distillation is industrially important in:",
        image: "",
        options: [
            "A. Sugarcane and crude oil processing",
            "B. Alcohol fermentation only",
            "C. Extraction of salts",
            "D. Dye synthesis only"
        ],
        answer: "A",
        explanation: "Used for heat‑sensitive fractions like sugar syrups and heavy petroleum fractions."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Tswett is credited with inventing chromatography in:",
        image: "",
        options: [
            "A. 1850",
            "B. 1906",
            "C. 1950",
            "D. 1990"
        ],
        answer: "B",
        explanation: "Mikhail Tswett first described the method in 1906 while separating plant pigments."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Thin‑layer chromatography uses a stationary phase coated on:",
        image: "",
        options: [
            "A. Glass column",
            "B. Glass plate or plastic sheet",
            "C. Filter paper",
            "D. Metal tube"
        ],
        answer: "B",
        explanation: "A thin layer of adsorbent (silica/alumina) is spread on a flat plate for rapid qualitative separation."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Rf value in TLC is calculated as:",
        image: "",
        options: [
            "A. Distance moved by solvent ÷ distance moved by spot",
            "B. Distance moved by spot ÷ distance moved by solvent front",
            "C. Distance between spots ÷ plate length",
            "D. Solvent front ÷ plate length"
        ],
        answer: "B",
        explanation: "Rf = (distance traveled by component) / (distance traveled by solvent front); always ≤ 1."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "A high Rf value indicates that the component:",
        image: "",
        options: [
            "A. Adsorbs strongly to stationary phase",
            "B. Moves easily with mobile phase",
            "C. Is heavier than solvent",
            "D. Is very polar"
        ],
        answer: "B",
        explanation: "Higher mobility means less retention on stationary phase and greater solubility in mobile phase."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Which is NOT a common adsorbent?",
        image: "",
        options: [
            "A. Silica gel",
            "B. Alumina",
            "C. Charcoal",
            "D. Ethanol"
        ],
        answer: "D",
        explanation: "Ethanol is a solvent/mobile phase; silica, alumina, and charcoal are solid adsorbents."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Differential extraction separates based on:",
        image: "",
        options: [
            "A. Differences in solubility in two immiscible solvents",
            "B. Differences in boiling points",
            "C. Sublimation behavior",
            "D. Adsorption strength"
        ],
        answer: "A",
        explanation: "Components partition between two immiscible liquids (e.g., water and ether) based on differing solubilities."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "The distribution coefficient K is ratio of solute concentrations in:",
        image: "",
        options: [
            "A. Organic phase ÷ aqueous phase at equilibrium",
            "B. Aqueous phase ÷ organic phase",
            "C. Solid ÷ liquid",
            "D. Gas ÷ liquid"
        ],
        answer: "A",
        explanation: "K = [solute in solvent 1] / [solute in solvent 2] at equilibrium; determines extraction efficiency."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Multiple extractions are more efficient than a single large extraction because:",
        image: "",
        options: [
            "A. More solvent is used",
            "B. Equilibrium shifts toward the extracting solvent each time",
            "C. It increases boiling point",
            "D. It avoids emulsion formation"
        ],
        answer: "B",
        explanation: "Removing solute incrementally drives further transfer into the extracting solvent, maximizing recovery."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "A compound melts sharply after purification; this indicates:",
        image: "",
        options: [
            "A. Presence of impurities",
            "B. High purity",
            "C. Decomposition",
            "D. Amorphous nature"
        ],
        answer: "B",
        explanation: "Pure crystalline compounds have narrow, sharp melting points; impurities lower and broaden melting range."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Which method is used to check purity of an organic compound?",
        image: "",
        options: [
            "A. Determination of melting/boiling point",
            "B. Visual inspection only",
            "C. Weighing the sample",
            "D. Measuring volume"
        ],
        answer: "A",
        explanation: "Sharp melting/boiling points and chromatographic homogeneity are standard purity indicators."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "In fractional distillation, the first fraction collected has:",
        image: "",
        options: [
            "A. Highest boiling point",
            "B. Lowest boiling point",
            "C. Highest density",
            "D. Highest molecular weight"
        ],
        answer: "B",
        explanation: "Vapors of more volatile, lower‑boiling components reach the condenser first."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "A capillary tube is used in vacuum distillation to:",
        image: "",
        options: [
            "A. Control vacuum level",
            "B. Introduce air bubbles to prevent bumping",
            "C. Measure boiling point",
            "D. Collect distillate"
        ],
        answer: "B",
        explanation: "A slow stream of air bubbles prevents violent, uneven boiling (bumping) under reduced pressure."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "The manometer in vacuum distillation measures:",
        image: "",
        options: [
            "A. Boiling point",
            "B. Pressure inside the system",
            "C. Flow rate",
            "D. Temperature"
        ],
        answer: "B",
        explanation: "Manometer monitors the reduced pressure to ensure correct boiling point conditions."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Which is NOT a purification method?",
        image: "",
        options: [
            "A. Crystallization",
            "B. Distillation",
            "C. Elemental analysis",
            "D. Chromatography"
        ],
        answer: "C",
        explanation: "Elemental analysis determines composition; it is a qualitative/quantitative characterization, not purification."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Qualitative analysis of organic compounds involves detecting:",
        image: "",
        options: [
            "A. Percentage of each element",
            "B. Presence of functional groups and elements",
            "C. Molecular weight",
            "D. Melting point only"
        ],
        answer: "B",
        explanation: "Qualitative analysis establishes what elements or functional groups are present, not how much."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "In Lassaigne’s test, organic compounds are fused with sodium metal to:",
        image: "",
        options: [
            "A. Convert covalently bonded elements into ionic salts",
            "B. Remove moisture",
            "C. Increase boiling point",
            "D. Form complexes"
        ],
        answer: "A",
        explanation: "Elements like N, S, halogens are covalently bound in organics; Na fusion converts them to water‑soluble salts like NaCN, Na₂S, NaX."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Prussian blue precipitate in Lassaigne’s test confirms:",
        image: "",
        options: [
            "A. Sulfur",
            "B. Nitrogen",
            "C. Chlorine",
            "D. Oxygen"
        ],
        answer: "B",
        explanation: "Fe₄[Fe(CN)₆]₃ (ferric ferrocyanide) gives Prussian blue color, indicating nitrogen."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Lead acetate gives black precipitate in Lassaigne’s test for:",
        image: "",
        options: [
            "A. Nitrogen",
            "B. Sulfur",
            "C. Halogens",
            "D. Phosphorus"
        ],
        answer: "B",
        explanation: "Black PbS precipitate confirms sulfur."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Acidifying Lassaigne extract with HNO₃ then adding AgNO₃ gives white precipitate for:",
        image: "",
        options: [
            "A. Chloride",
            "B. Bromide",
            "C. Iodide",
            "D. Sulfate"
        ],
        answer: "A",
        explanation: "AgCl is white, soluble in ammonia; AgBr pale yellow; AgI yellow."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Beilstein’s test detects:",
        image: "",
        options: [
            "A. Nitrogen",
            "B. Halogens",
            "C. Sulfur",
            "D. Oxygen"
        ],
        answer: "B",
        explanation: "Copper wire test; halogens form volatile copper halides giving green flame."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Which functional group gives effervescence with sodium carbonate?",
        image: "",
        options: [
            "A. Alcohol",
            "B. Carboxylic acid",
            "C. Ketone",
            "D. Alkane"
        ],
        answer: "B",
        explanation: "Carboxylic acids are stronger than carbonic acid; release CO₂ gas."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "2,4‑DNP reagent gives yellow/orange precipitate with:",
        image: "",
        options: [
            "A. Alcohols",
            "B. Aldehydes and ketones",
            "C. Carboxylic acids",
            "D. Amines"
        ],
        answer: "B",
        explanation: "2,4‑Dinitrophenylhydrazine forms crystalline hydrazones with carbonyl compounds."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Tollens’ reagent distinguishes:",
        image: "",
        options: [
            "A. Alkanes from alkenes",
            "B. Aldehydes from ketones",
            "C. Alcohols from acids",
            "D. Amines from amides"
        ],
        answer: "B",
        explanation: "Aldehydes reduce Ag⁺ to metallic silver mirror; ketones do not under mild conditions."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Lucas reagent differentiates:",
        image: "",
        options: [
            "A. Primary, secondary, tertiary alcohols",
            "B. Alkenes from alkynes",
            "C. Acids from phenols",
            "D. Esters from amides"
        ],
        answer: "A",
        explanation: "Tertiary alcohols react instantly; secondary reacts slowly; primary no reaction at room temp."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Ferric chloride test is characteristic for:",
        image: "",
        options: [
            "A. Alcohols",
            "B. Phenols",
            "C. Alkanes",
            "D. Ethers"
        ],
        answer: "B",
        explanation: "Phenols form colored complexes (violet/blue/green) with neutral FeCl₃."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Solubility tests classify compounds based on reaction with:",
        image: "",
        options: [
            "A. Water, acid, base, ether",
            "B. Only organic solvents",
            "C. Only strong acids",
            "D. Only heavy metals"
        ],
        answer: "A",
        explanation: "Solubility behavior in these solvents helps categorize functional groups."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Which is purified by sublimation?",
        image: "",
        options: [
            "A. Benzoic acid",
            "B. Ethanol",
            "C. Acetone",
            "D. Glucose"
        ],
        answer: "A",
        explanation: "Benzoic acid, camphor, naphthalene, and ammonium chloride sublime readily."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "A mixture of o‑nitrophenol and p‑nitrophenol is separated by:",
        image: "",
        options: [
            "A. Steam distillation",
            "B. Fractional crystallization",
            "C. Simple distillation",
            "D. Sublimation"
        ],
        answer: "A",
        explanation: "Ortho‑isomer is steam‑volatile due to intramolecular H‑bonding; para‑isomer is not."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Azeotropic distillation is necessary because:",
        image: "",
        options: [
            "A. Mixture has no boiling point",
            "B. Composition does not change on distillation",
            "C. Components are ionic",
            "D. Vapor pressure is zero"
        ],
        answer: "B",
        explanation: "Constant boiling point with identical liquid‑vapor composition prevents normal distillation separation."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "In paper chromatography, the stationary phase is:",
        image: "",
        options: [
            "A. Cellulose‑bound water",
            "B. Paper fibers only",
            "C. Organic solvent",
            "D. Silica layer"
        ],
        answer: "A",
        explanation: "Water adsorbed on cellulose acts as stationary phase; solvent is mobile phase."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Which statement about crystallization is TRUE?",
        image: "",
        options: [
            "A. Hot solution is filtered while hot to remove insoluble impurities",
            "B. Solvent should dissolve the compound equally at all temperatures",
            "C. Crystals form faster on rapid cooling",
            "D. Impurities always crystallize first"
        ],
        answer: "A",
        explanation: "Hot filtration prevents premature crystallization of product; insoluble impurities are removed."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Decolorizing carbon is used in crystallization to:",
        image: "",
        options: [
            "A. Lower boiling point",
            "B. Adsorb colored impurities",
            "C. Increase solubility",
            "D. Speed up cooling"
        ],
        answer: "B",
        explanation: "Activated charcoal adsorbs high‑molecular‑weight colored impurities."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Which pair is separated by fractional distillation?",
        image: "",
        options: [
            "A. Acetone (56°C) and methanol (65°C)",
            "B. Water and salt",
            "C. Naphthalene and sand",
            "D. Ethanol and water azeotrope"
        ],
        answer: "A",
        explanation: "Small boiling point difference requires fractionation; salt/water is simple distillation; naphthalene/sand sublimation; azeotrope needs special methods."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "The role of asbestos sheet in sublimation is to:",
        image: "",
        options: [
            "A. Hold the funnel",
            "B. Support the china dish and distribute heat",
            "C. Cool the vapors",
            "D. Collect sublimate"
        ],
        answer: "B",
        explanation: "Asbestos sheet supports the dish and ensures uniform heating."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "If a compound decomposes before boiling, the appropriate method is:",
        image: "",
        options: [
            "A. Vacuum distillation",
            "B. Simple distillation",
            "C. Steam distillation",
            "D. Fractional distillation"
        ],
        answer: "A",
        explanation: "Vacuum lowers boiling point below decomposition temperature."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Which is NOT a chromatography phase pair?",
        image: "",
        options: [
            "A. Solid‑liquid",
            "B. Liquid‑liquid",
            "C. Gas‑liquid",
            "D. Solid‑solid"
        ],
        answer: "D",
        explanation: "Chromatography requires a mobile phase (liquid/gas) and stationary phase (solid/liquid); solid‑solid is not used."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Adsorption chromatography works best for:",
        image: "",
        options: [
            "A. Non‑volatile ionic compounds",
            "B. Organic compounds with differing polarity",
            "C. Gaseous mixtures only",
            "D. Large polymers only"
        ],
        answer: "B",
        explanation: "Differences in polarity lead to differing adsorption strengths on polar adsorbents."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "The term elution refers to:",
        image: "",
        options: [
            "A. Adsorption of solute",
            "B. Washing out adsorbed solute with solvent",
            "C. Evaporation of solvent",
            "D. Crystallization of solute"
        ],
        answer: "B",
        explanation: "Elution is the process of desorbing and removing components from the stationary phase."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Which method separates liquids that are immiscible?",
        image: "",
        options: [
            "A. Separating funnel",
            "B. Simple distillation",
            "C. Fractional crystallization",
            "D. Sublimation"
        ],
        answer: "A",
        explanation: "Immiscible liquids form distinct layers and are separated by gravity in a separating funnel."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Qualitative analysis confirms presence of elements except:",
        image: "",
        options: [
            "A. Carbon",
            "B. Hydrogen",
            "C. Oxygen",
            "D. Nitrogen"
        ],
        answer: "C",
        explanation: "Oxygen is inferred indirectly; no direct general test like Lassaigne’s exists."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "A positive Fehling’s test indicates:",
        image: "",
        options: [
            "A. Ketone",
            "B. Aliphatic aldehyde",
            "C. Alcohol",
            "D. Ester"
        ],
        answer: "B",
        explanation: "Red precipitate of Cu₂O; aromatic aldehydes and ketones do not react."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Iodoform test is positive for compounds with:",
        image: "",
        options: [
            "A. CH₃CO‑ or CH₃CH(OH)‑ group",
            "B. –COOH group",
            "C. –CHO group",
            "D. –NH₂ group"
        ],
        answer: "A",
        explanation: "Methyl ketones and alcohols oxidizable to methyl ketones give yellow CHI₃ precipitate."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Which method is most effective for separating closely related homologs?",
        image: "",
        options: [
            "A. Fractional distillation",
            "B. Simple crystallization",
            "C. Sublimation",
            "D. Decantation"
        ],
        answer: "A",
        explanation: "Small boiling point differences require repeated fractionation for homolog separation."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "The purity of a liquid is best checked by:",
        image: "",
        options: [
            "A. Boiling point range",
            "B. Color",
            "C. Density",
            "D. Odor"
        ],
        answer: "A",
        explanation: "Pure liquids have a constant boiling point; impurities cause boiling over a range."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Which of the following is a disadvantage of crystallization?",
        image: "",
        options: [
            "A. Always gives 100% recovery",
            "B. Requires suitable solvent and may lose product in mother liquor",
            "C. Only works for ionic compounds",
            "D. Needs high temperature only"
        ],
        answer: "B",
        explanation: "Some product remains dissolved in mother liquor; solvent selection is critical."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "In chromatography, if mobile phase is polar, ____ components move faster:",
        image: "",
        options: [
            "A. Polar",
            "B. Non‑polar",
            "C. Ionic",
            "D. High molecular weight"
        ],
        answer: "A",
        explanation: "Like dissolves like; polar mobile phase carries polar components more readily."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "The main advantage of steam distillation over simple distillation is:",
        image: "",
        options: [
            "A. Lower cost",
            "B. Distillation below 100°C without decomposition",
            "C. Faster separation of miscible liquids",
            "D. Higher yield always"
        ],
        answer: "B",
        explanation: "Lowers effective boiling point, protecting heat‑sensitive compounds."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Which test confirms unsaturation?",
        image: "",
        options: [
            "A. Bromine water decolorization",
            "B. Ferric chloride",
            "C. Iodoform",
            "D. Tollens’"
        ],
        answer: "A",
        explanation: "Alkenes/alkynes add Br₂, decolorizing reddish‑brown bromine water."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "A mixture of benzoic acid and naphthalene can be separated by:",
        image: "",
        options: [
            "A. Sublimation followed by acid‑base extraction",
            "B. Simple distillation",
            "C. Fractional crystallization",
            "D. Steam distillation only"
        ],
        answer: "A",
        explanation: "Naphthalene sublimes; benzoic acid can be extracted with base then precipitated with acid."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Which is the correct order of steps in crystallization?",
        image: "",
        options: [
            "A. Dissolve → filter hot → cool → filter crystals → dry",
            "B. Cool → dissolve → filter → dry",
            "C. Dissolve → cool → filter hot → dry",
            "D. Filter → dissolve → cool → evaporate"
        ],
        answer: "A",
        explanation: "Standard sequence ensures removal of insoluble impurities before crystallization."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "The purpose of heating under reflux is to:",
        image: "",
        options: [
            "A. Prevent loss of volatile solvent/reactant",
            "B. Increase boiling point",
            "C. Speed up distillation",
            "D. Cause sublimation"
        ],
        answer: "A",
        explanation: "Vapors condense and return to flask; allows prolonged heating without evaporation loss."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Gas chromatography separates based on:",
        image: "",
        options: [
            "A. Partition between gaseous mobile phase and liquid stationary phase",
            "B. Adsorption only",
            "C. Solubility in water",
            "D. Melting point"
        ],
        answer: "A",
        explanation: "Gas‑liquid chromatography relies on differing vapor pressures and partitioning."
    },
    {
        topic: "Organic compounds purification and qualitative analysis",
        question: "Which statement is INCORRECT?",
        image: "",
        options: [
            "A. Simple distillation for large BP differences",
            "B. Fractional distillation for close BP differences",
            "C. Steam distillation for water‑soluble compounds",
            "D. Vacuum distillation for heat‑sensitive liquids"
        ],
        answer: "C",
        explanation: "Steam distillation requires compounds to be immiscible with water and volatile in steam."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Organic chemistry is fundamentally defined as the study of:",
        image: "",
        options: [
            "A. All compounds found in living organisms only",
            "B. Carbon compounds and their derivatives",
            "C. Compounds containing carbon-hydrogen bonds exclusively",
            "D. Compounds synthesized in laboratory settings"
        ],
        answer: "B",
        explanation: "Modern definition: organic chemistry studies carbon compounds; carbon’s unique bonding ability gives it unmatched chemical diversity, forming the basis of the discipline."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Which factor does NOT contribute to carbon’s exceptional chemical diversity?",
        image: "",
        options: [
            "A. Strong carbon‑carbon covalent bonds",
            "B. Ability to form four covalent bonds",
            "C. Ability to bond strongly with other elements",
            "D. High electronegativity comparable to fluorine"
        ],
        answer: "D",
        explanation: "Carbon has moderate electronegativity; its diversity comes from catenation, tetravalency, and versatile bonding, not extreme electronegativity."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Who first coined the term 'organic chemistry' in 1806?",
        image: "",
        options: [
            "A. Friedrich Wöhler",
            "B. Jöns Jacob Berzelius",
            "C. Auguste Kekulé",
            "D. Alexander Butlerov"
        ],
        answer: "B",
        explanation: "Berzelius introduced the term, initially restricting it to compounds derived from biological sources."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "The 'vital force theory' (vitalism) proposed that:",
        image: "",
        options: [
            "A. Organic compounds contain energy not found in inorganic matter",
            "B. Organic compounds can only be formed under the influence of a 'vital force' in living organisms",
            "C. Carbon is the only element essential for life",
            "D. Inorganic compounds cannot be converted into organic compounds"
        ],
        answer: "B",
        explanation: "Vitalism claimed organic substances required a supernatural 'life force' present only in plants and animals, separating them from inorganic matter."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Which landmark experiment disproved the vital force theory?",
        image: "",
        options: [
            "A. Synthesis of methane from carbon and hydrogen",
            "B. Synthesis of urea from ammonium cyanate",
            "C. Preparation of ethanol from ethene",
            "D. Formation of acetic acid from carbon monoxide"
        ],
        answer: "B",
        explanation: "In 1828, Friedrich Wöhler converted ammonium cyanate (inorganic salt) into urea (biological compound), proving organic compounds could form without a vital force."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Wöhler’s synthesis demonstrated that ammonium cyanate and urea are:",
        image: "",
        options: [
            "A. Allotropes of carbon",
            "B. Isomers with identical molecular formula but different structures",
            "C. Identical compounds with different names",
            "D. Inorganic and organic forms of nitrogen"
        ],
        answer: "B",
        explanation: "Both have formula CH₄N₂O; different arrangement of atoms makes them isomers, a fact Berzelius acknowledged after Wöhler’s discovery."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Auguste Kekulé is credited with first proposing that isomerism arises from:",
        image: "",
        options: [
            "A. Carbon’s ability to form four bonds and diverse connectivity",
            "B. Different atomic weights of carbon isotopes",
            "C. Vital force variations in living systems",
            "D. Differences in reaction conditions"
        ],
        answer: "A",
        explanation: "Kekulé linked isomerism to carbon’s tetravalency and capacity for varied chain/ring arrangements."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Which scientist proposed the tetrahedral arrangement of carbon’s valence bonds in 1862?",
        image: "",
        options: [
            "A. Archibald Couper",
            "B. Alexander Butlerov",
            "C. Gilbert Lewis",
            "D. Linus Pauling"
        ],
        answer: "B",
        explanation: "Butlerov also advanced structural theory, introduced double bonds in formulas, and discovered hexamine and formaldehyde."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Archibald Couper contributed to organic theory by:",
        image: "",
        options: [
            "A. Disproving vitalism",
            "B. Developing concepts of tetravalent carbon linking into large molecules",
            "C. Proposing the octet rule",
            "D. Discovering the benzene structure"
        ],
        answer: "B",
        explanation: "Couper formalized the idea that carbon atoms bond to form extended structures, laying groundwork for structural formulas."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Gilbert Lewis introduced the modern concept of covalent bonding based on:",
        image: "",
        options: [
            "A. Electron sharing between atoms",
            "B. Transfer of valence electrons",
            "C. Resonance delocalization",
            "D. Hybridization of orbitals"
        ],
        answer: "A",
        explanation: "In 1916, Lewis described covalent bonds as shared electron pairs, revolutionizing bonding theory."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Linus Pauling extended Lewis’s ideas by proposing:",
        image: "",
        options: [
            "A. The concept of resonance",
            "B. The tetrahedral carbon model",
            "C. Mechanistic classification of reactions",
            "D. The vital force theory"
        ],
        answer: "A",
        explanation: "Pauling’s work on resonance and electronegativity refined understanding of bonding in conjugated systems."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Sir Christopher Ingold is best known for:",
        image: "",
        options: [
            "A. Synthesizing urea",
            "B. Organizing organic reactions into mechanistic schemes",
            "C. Coining the term 'organic chemistry'",
            "D. Proposing structural formulas"
        ],
        answer: "B",
        explanation: "Ingold systematized reaction mechanisms (e.g., nucleophilic/electrophilic pathways) to explain organic transformations."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Sir Robert Robinson focused his work on:",
        image: "",
        options: [
            "A. Electron behavior as the driver of molecular change",
            "B. Synthesizing biological compounds",
            "C. Developing IUPAC nomenclature",
            "D. Discovering new elements"
        ],
        answer: "A",
        explanation: "Robinson emphasized the role of electron distribution and movement in organic reactivity."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "The first priority rule for selecting the parent hydrocarbon chain is:",
        image: "",
        options: [
            "A. Maximum chain length",
            "B. Maximum number of substituents of the highest‑priority suffix functional group",
            "C. Maximum number of multiple bonds",
            "D. Maximum number of alkyl branches"
        ],
        answer: "B",
        explanation: "Functional group precedence takes first place; chain length and multiple bonds are subsequent criteria."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Which is the correct order of priority for choosing the parent chain?",
        image: "",
        options: [
            "A. Length → functional group → multiple bonds → substituents",
            "B. Functional group → multiple bonds → length → prefix substituents → single bonds",
            "C. Multiple bonds → length → functional group → substituents",
            "D. Substituents → functional group → length → multiple bonds"
        ],
        answer: "B",
        explanation: "Per the given text: 1) highest‑priority suffix group count; 2) max multiple bonds; 3) max length; 4) max prefix substituents; 5) max single bonds."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "When ordering side‑chains and secondary functional groups alphabetically, which prefix is ignored?",
        image: "",
        options: [
            "A. iso‑",
            "B. di‑, tri‑, etc.",
            "C. cyclo‑",
            "D. neo‑"
        ],
        answer: "B",
        explanation: "Multiplying prefixes like di‑ and tri‑ do not affect alphabetical ordering; only the base name is used."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "In numbering a carbon chain, the first rule is to assign lowest locants to:",
        image: "",
        options: [
            "A. Alkyl substituents",
            "B. The highest‑priority suffix functional group",
            "C. Double bonds",
            "D. Triple bonds"
        ],
        answer: "B",
        explanation: "Functional group locants take precedence over multiple bonds and substituents."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "The stem 'meth‑' indicates how many carbon atoms?",
        image: "",
        options: [
            "A. 1",
            "B. 2",
            "C. 3",
            "D. 4"
        ],
        answer: "A",
        explanation: "meth‑ = 1; eth‑ = 2; prop‑ = 3; but‑ = 4; pent‑ = 5; hex‑ = 6."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "The suffix '‑an' indicates:",
        image: "",
        options: [
            "A. Presence of a double bond",
            "B. Only single carbon‑carbon bonds",
            "C. Presence of a triple bond",
            "D. A cyclic structure"
        ],
        answer: "B",
        explanation: "‑an = saturated alkane; ‑en = alkene with double bond."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "The name 'butane' means:",
        image: "",
        options: [
            "A. 3 carbons, one double bond",
            "B. 4 carbons, only single bonds",
            "C. 4 carbons, one double bond",
            "D. 5 carbons, saturated"
        ],
        answer: "B",
        explanation: "but‑ = 4 carbons; ‑an = saturated; so four‑carbon alkane."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Removing one hydrogen from methane yields which group?",
        image: "",
        options: [
            "A. Ethyl",
            "B. Methyl",
            "C. Propyl",
            "D. Butyl"
        ],
        answer: "B",
        explanation: "Alkyl groups: alkane name → replace '‑ane' with '‑yl'; CH₄ → CH₃‑ = methyl."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "The correct structure for 2‑methylpentane is:",
        image: "",
        options: [
            "A. CH₃CH₂CH₂CH(CH₃)CH₃",
            "B. CH₃CH(CH₃)CH₂CH₂CH₃",
            "C. CH₃CH₂CH(CH₃)CH₂CH₃",
            "D. CH₃CH₂CH₂CH₂CH₂CH₃"
        ],
        answer: "B",
        explanation: "pent‑ = 5‑carbon chain; methyl on C‑2; numbering from the closest end gives the lowest locant."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "2,3‑dimethylbutane has a parent chain of length:",
        image: "",
        options: [
            "A. 2 carbons",
            "B. 3 carbons",
            "C. 4 carbons",
            "D. 6 carbons"
        ],
        answer: "C",
        explanation: "but‑ = 4‑carbon main chain; two methyl substituents on C‑2 and C‑3."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "The prefix 'cyclo‑' indicates:",
        image: "",
        options: [
            "A. Unsaturated chain",
            "B. Carbon atoms arranged in a ring",
            "C. Branched structure",
            "D. Isomeric form"
        ],
        answer: "B",
        explanation: "Cycloalkanes have carbon atoms joined in a closed ring rather than an open chain."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Propene has the structure:",
        image: "",
        options: [
            "A. CH₃CH₂CH₃",
            "B. CH₃CH=CH₂",
            "C. CH₂=CH₂",
            "D. CH≡CCH₃"
        ],
        answer: "B",
        explanation: "prop‑ = 3 carbons; ‑en = double bond; simplest alkene is CH₃CH=CH₂."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Which scientist first recognized that carbon forms four covalent bonds?",
        image: "",
        options: [
            "A. Wöhler",
            "B. Kekulé",
            "C. Berzelius",
            "D. Butlerov"
        ],
        answer: "B",
        explanation: "Kekulé was among the first to explicitly state carbon’s tetravalency, foundational to structural theory."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Vitalism was eventually discarded because:",
        image: "",
        options: [
            "A. All organic compounds were found to contain carbon",
            "B. Organic compounds were synthesized from inorganic starting materials",
            "C. Inorganic compounds were found in living tissue",
            "D. Carbon was identified as a common element"
        ],
        answer: "B",
        explanation: "Wöhler’s urea synthesis and later preparations proved organic compounds require no special 'vital force'."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "The term 'catenation' refers to carbon’s ability to:",
        image: "",
        options: [
            "A. Bond with other elements",
            "B. Form long chains and rings with itself",
            "C. Form double and triple bonds",
            "D. Exhibit isomerism"
        ],
        answer: "B",
        explanation: "Catenation is self‑linkage; carbon’s strong C‑C bonds enable extended chains, a key source of organic diversity."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Which compound was historically considered organic but prepared from inorganic reactants by Wöhler?",
        image: "",
        options: [
            "A. Ammonium cyanate",
            "B. Urea",
            "C. Acetic acid",
            "D. Ethanol"
        ],
        answer: "B",
        explanation: "Urea is a biological waste product; Wöhler made it from inorganic ammonium cyanate."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "When numbering a chain, if functional groups are absent, priority goes to:",
        image: "",
        options: [
            "A. Alkyl substituents",
            "B. Multiple bonds",
            "C. Chain length only",
            "D. Alphabetical order"
        ],
        answer: "B",
        explanation: "Without functional groups, lowest locants are assigned to double/triple bonds first."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "In naming, 'hydroxy' is the prefix for which functional group?",
        image: "",
        options: [
            "A. Aldehyde",
            "B. Alcohol (‑OH)",
            "C. Ketone",
            "D. Carboxylic acid"
        ],
        answer: "B",
        explanation: "‑OH as a substituent is designated 'hydroxy' when a higher‑priority group takes the suffix."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Which pair illustrates isomerism proven by Wöhler’s work?",
        image: "",
        options: [
            "A. NH₄OCN and CO(NH₂)₂",
            "B. CH₄ and C₂H₆",
            "C. C₂H₅OH and CH₃OCH₃",
            "D. C₂H₄ and C₂H₆"
        ],
        answer: "A",
        explanation: "Ammonium cyanate and urea share formula CH₄N₂O but differ in connectivity."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "The longest continuous carbon chain in a molecule is called the:",
        image: "",
        options: [
            "A. Side chain",
            "B. Parent chain",
            "C. Alkyl group",
            "D. Skeleton bond"
        ],
        answer: "B",
        explanation: "Parent chain determines the root name and is chosen by the priority rules."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Side chains are defined as carbon chains that are:",
        image: "",
        options: [
            "A. Part of the longest chain",
            "B. Branched off the parent chain",
            "C. Containing heteroatoms only",
            "D. Cyclic in structure"
        ],
        answer: "B",
        explanation: "Any chain not part of the main parent chain is a side‑chain or substituent."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "For 2‑methylpentane, numbering from the opposite end would give locant 4 instead of 2. We choose 2 because:",
        image: "",
        options: [
            "A. It matches the alphabetical order",
            "B. We use the lowest possible set of locants",
            "C. Methyl groups prefer lower numbers",
            "D. The chain length changes"
        ],
        answer: "B",
        explanation: "IUPAC rule: number to give substituents and functional groups the smallest possible locants."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Which scientist was originally trained as an architect?",
        image: "",
        options: [
            "A. Friedrich Wöhler",
            "B. Auguste Kekulé",
            "C. Archibald Couper",
            "D. Alexander Butlerov"
        ],
        answer: "B",
        explanation: "Kekulé’s architectural background may have influenced his structural models of molecules."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "The formula for cyclohexane is:",
        image: "",
        options: [
            "A. C₆H₁₀",
            "B. C₆H₁₂",
            "C. C₆H₁₄",
            "D. C₆H₆"
        ],
        answer: "B",
        explanation: "Cycloalkanes have formula CₙH₂ₙ; cyclohexane n=6 → C₆H₁₂."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Which of the following is NOT an alkane?",
        image: "",
        options: [
            "A. Methane",
            "B. Ethane",
            "C. Propene",
            "D. Butane"
        ],
        answer: "C",
        explanation: "Propene ends in ‑en, indicating a double bond; it is an alkene."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Carbon forms four bonds because:",
        image: "",
        options: [
            "A. It has four valence electrons",
            "B. It has four core electrons",
            "C. It is in period 4",
            "D. It has a charge of +4"
        ],
        answer: "A",
        explanation: "Valence‑shell configuration 2s²2p² gives four valence electrons, forming four covalent bonds."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "The correct name for CH₃CH(CH₃)CH(CH₃)CH₃ is:",
        image: "",
        options: [
            "A. 2,3‑dimethylbutane",
            "B. 2,2‑dimethylbutane",
            "C. 1,2‑dimethylbutane",
            "D. 2‑methylpentane"
        ],
        answer: "A",
        explanation: "4‑carbon parent chain; methyl groups at C‑2 and C‑3."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "When multiple functional groups are present, the suffix is assigned to the group with:",
        image: "",
        options: [
            "A. Highest molecular weight",
            "B. Highest precedence order",
            "C. Lowest locant",
            "D. Most atoms"
        ],
        answer: "B",
        explanation: "Functional group precedence determines which group defines the suffix; others become prefixes."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "The prefix 'di‑' in 'dimethyl' means:",
        image: "",
        options: [
            "A. Two carbon atoms in the parent chain",
            "B. Two methyl substituents",
            "C. Double bond present",
            "D. Cyclic structure"
        ],
        answer: "B",
        explanation: "Multiplying prefixes indicate number of identical substituents."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Which scientist discovered the formose reaction?",
        image: "",
        options: [
            "A. Butlerov",
            "B. Kekulé",
            "C. Wöhler",
            "D. Lewis"
        ],
        answer: "A",
        explanation: "Butlerov discovered the formose reaction (1861) producing sugars from formaldehyde."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Alkyl groups differ from alkanes by:",
        image: "",
        options: [
            "A. One extra hydrogen atom",
            "B. One fewer hydrogen atom and a free bond",
            "C. A double bond",
            "D. A cyclic structure"
        ],
        answer: "B",
        explanation: "Alkane CₙH₂ₙ₊₂ → alkyl CₙH₂ₙ₊₁‑; one H removed to form a bonding site."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Which statement about vitalism is TRUE?",
        image: "",
        options: [
            "A. It remains the accepted theory today",
            "B. It was disproven by synthesis of organic compounds from inorganic sources",
            "C. It was proposed by Wöhler",
            "D. It applies only to inorganic compounds"
        ],
        answer: "B",
        explanation: "Experimental disproof began with Wöhler; modern chemistry shows no special 'vital force' exists."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "The first major milestone in organic chemistry after vitalism was:",
        image: "",
        options: [
            "A. Discovery of benzene",
            "B. Wöhler’s urea synthesis",
            "C. Lewis’s bond theory",
            "D. IUPAC nomenclature adoption"
        ],
        answer: "B",
        explanation: "1828 synthesis broke the conceptual barrier between organic and inorganic."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Which stem corresponds to 5 carbon atoms?",
        image: "",
        options: [
            "A. but‑",
            "B. pent‑",
            "C. hex‑",
            "D. prop‑"
        ],
        answer: "B",
        explanation: "pent‑ = 5; hex‑ = 6; but‑ = 4; prop‑ = 3."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "If two possible parent chains have equal length, choose the one with:",
        image: "",
        options: [
            "A. More multiple bonds",
            "B. Fewer substituents",
            "C. More branches",
            "D. Alphabetical preference"
        ],
        answer: "A",
        explanation: "After functional group priority, maximum multiple bonds is the deciding tie‑breaker."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "The 'locant' in nomenclature refers to:",
        image: "",
        options: [
            "A. The name of the functional group",
            "B. The number indicating position on the parent chain",
            "C. The total number of carbons",
            "D. The type of bond present"
        ],
        answer: "B",
        explanation: "Locants are numerical positions specifying where substituents/bonds occur."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Which compound is an alkene?",
        image: "",
        options: [
            "A. Ethane",
            "B. Ethene",
            "C. Cyclohexane",
            "D. Methane"
        ],
        answer: "B",
        explanation: "ethene: eth‑ = 2 carbons; ‑en = double bond."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "The concept that carbon bonds are directed in space was first suggested by:",
        image: "",
        options: [
            "A. Butlerov",
            "B. Wöhler",
            "C. Robinson",
            "D. Ingold"
        ],
        answer: "A",
        explanation: "Butlerov proposed the tetrahedral arrangement of carbon bonds in 1862."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "When naming, 'oxy' is the prefix for which group?",
        image: "",
        options: [
            "A. Ether linkage (‑O‑)",
            "B. Hydroxyl",
            "C. Ketone",
            "D. Ester"
        ],
        answer: "A",
        explanation: "‑O‑ as a substituent is denoted 'oxy' or 'oxyalkane' depending on context."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Which scientist contributed to both structural theory and practical synthesis?",
        image: "",
        options: [
            "A. Butlerov",
            "B. Lewis",
            "C. Pauling",
            "D. Robinson"
        ],
        answer: "A",
        explanation: "Butlerov advanced structural theory and synthesized hexamine, formaldehyde, and sugars."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "The correct order of naming steps is:",
        image: "",
        options: [
            "A. Parent chain → functional group → side chains → numbering → bonds",
            "B. Numbering → parent chain → functional group → substituents",
            "C. Functional group → side chains → chain length → bonds",
            "D. Chain length → substituents → functional group → numbering"
        ],
        answer: "A",
        explanation: "Per the text: parent chain → highest‑priority functional group → side chains → other groups → bonds → numbering."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Alphabetical ordering places 'ethyl' before 'dimethyl' because:",
        image: "",
        options: [
            "A. 'e' comes before 'm' and 'di‑' is ignored",
            "B. Ethyl has more carbons",
            "C. Dimethyl is a higher‑priority group",
            "D. 'di‑' is counted alphabetically"
        ],
        answer: "A",
        explanation: "Multiplying prefixes do not affect alphabetical sorting; compare the first letter of the substituent name itself."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Which is the correct formula for ethyl group?",
        image: "",
        options: [
            "A. CH₃‑",
            "B. CH₃CH₂‑",
            "C. CH₃CH₂CH₂‑",
            "D. CH₂=CH‑"
        ],
        answer: "B",
        explanation: "Ethane CH₃CH₃ → remove one H → ethyl CH₃CH₂‑."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "The main reason organic chemistry is a distinct discipline is:",
        image: "",
        options: [
            "A. Compounds only come from life",
            "B. Carbon’s unique bonding capacity produces vast diversity",
            "C. It uses different laboratory equipment",
            "D. It only studies biological molecules"
        ],
        answer: "B",
        explanation: "Carbon’s catenation, tetravalency, and bond versatility create millions of compounds, justifying a separate field."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Before Wöhler, Berzelius classified organic compounds as:",
        image: "",
        options: [
            "A. Formed only by chemical synthesis",
            "B. Derived exclusively from living sources",
            "C. Having no relation to life",
            "D. Simple inorganic salts"
        ],
        answer: "B",
        explanation: "Early definition: organic = biological origin; inorganic = non‑living."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Which of the following is NOT a milestone in structural theory?",
        image: "",
        options: [
            "A. Kekulé’s tetravalent carbon",
            "B. Couper’s bonding schemes",
            "C. Butlerov’s tetrahedral model",
            "D. Wöhler’s vitalism proposal"
        ],
        answer: "D",
        explanation: "Wöhler disproved vitalism; he did not propose it."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "In 1916, Gilbert Lewis published work explaining:",
        image: "",
        options: [
            "A. The tetrahedral carbon",
            "B. Electron‑pair sharing in covalent bonds",
            "C. Resonance structures",
            "D. Reaction mechanisms"
        ],
        answer: "B",
        explanation: "Lewis’s 1916 paper introduced the shared‑electron‑pair model of bonding."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "For a compound with both alcohol and alkene groups, numbering prioritizes:",
        image: "",
        options: [
            "A. The double bond",
            "B. The hydroxyl group",
            "C. The longer chain",
            "D. The alkyl substituent"
        ],
        answer: "B",
        explanation: "Alcohol has higher functional group precedence than alkene; it gets the lowest locant."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Which scientist is associated with both benzene structure and tetravalent carbon?",
        image: "",
        options: [
            "A. Kekulé",
            "B. Couper",
            "C. Butlerov",
            "D. Pauling"
        ],
        answer: "A",
        explanation: "Kekulé proposed both tetravalency and the cyclic structure of benzene."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "The IUPAC name for CH₃CH₂CH₂CH₃ is:",
        image: "",
        options: [
            "A. Propane",
            "B. Butane",
            "C. Pentane",
            "D. Ethane"
        ],
        answer: "B",
        explanation: "4 carbons, all single bonds → but‑ + ‑an → butane."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Which statement correctly describes the evolution of organic chemistry?",
        image: "",
        options: [
            "A. Began with synthesis, moved to theory",
            "B. Began with vitalism, disproved by synthesis, advanced by structural theory",
            "C. Was always based on quantum mechanics",
            "D. Started with modern IUPAC rules"
        ],
        answer: "B",
        explanation: "Chronology: vitalism → Wöhler’s synthesis → structural theory → bonding models → mechanisms."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "If two substituents are identical, which prefix is used for three of them?",
        image: "",
        options: [
            "A. di‑",
            "B. tri‑",
            "C. tetra‑",
            "D. penta‑"
        ],
        answer: "B",
        explanation: "di‑ = 2; tri‑ = 3; tetra‑ = 4; penta‑ = 5."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "The formula for cyclopropane is:",
        image: "",
        options: [
            "A. C₃H₆",
            "B. C₃H₈",
            "C. C₃H₄",
            "D. C₃H₃"
        ],
        answer: "A",
        explanation: "Cycloalkane CₙH₂ₙ; n=3 → C₃H₆."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Which scientist’s work directly paved the way for IUPAC structural rules?",
        image: "",
        options: [
            "A. Couper and Butlerov",
            "B. Wöhler and Berzelius",
            "C. Lewis and Pauling",
            "D. Robinson and Ingold"
        ],
        answer: "A",
        explanation: "Couper and Butlerov formalized structural representation and bonding principles essential for systematic naming."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "The numbering rule that gives the lowest set of locants is called the:",
        image: "",
        options: [
            "A. Lowest locant rule",
            "B. Alphabetical rule",
            "C. Precedence rule",
            "D. Chain length rule"
        ],
        answer: "A",
        explanation: "IUPAC’s lowest locant rule ensures positions are numbered to minimize numerical values."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Organic chemistry’s industrial importance includes:",
        image: "",
        options: [
            "A. Pharmaceuticals and petrochemicals",
            "B. Metallurgy only",
            "C. Inorganic fertilizers",
            "D. Glass production"
        ],
        answer: "A",
        explanation: "The text highlights critical roles in pharmaceuticals (biochemistry) and petrochemicals (energy)."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Which of the following is a saturated hydrocarbon?",
        image: "",
        options: [
            "A. Ethene",
            "B. Ethyne",
            "C. Ethane",
            "D. Propene"
        ],
        answer: "C",
        explanation: "Saturated = only single bonds; ethane C₂H₆ is an alkane."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "The discovery that organic compounds follow the same physical laws as inorganic compounds began with:",
        image: "",
        options: [
            "A. Wöhler’s synthesis",
            "B. Kekulé’s structure",
            "C. Lewis’s bond theory",
            "D. Butlerov’s isomerism"
        ],
        answer: "A",
        explanation: "Wöhler’s result showed organic compounds obey ordinary chemical principles, not separate 'vital' laws."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "When selecting between two chains of equal length with same functional groups, choose the one with:",
        image: "",
        options: [
            "A. More substituents cited as prefixes",
            "B. Fewer substituents",
            "C. Straight chain only",
            "D. Ring structure"
        ],
        answer: "A",
        explanation: "Per text: after length, select chain with maximum number of prefix substituents."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "The root 'hex‑' means:",
        image: "",
        options: [
            "A. 3 carbons",
            "B. 4 carbons",
            "C. 5 carbons",
            "D. 6 carbons"
        ],
        answer: "D",
        explanation: "hex‑ = 6 carbon atoms in the parent chain."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Which scientist first used structural formulas showing bond order?",
        image: "",
        options: [
            "A. Archibald Couper",
            "B. Friedrich Wöhler",
            "C. Jöns Berzelius",
            "D. Gilbert Lewis"
        ],
        answer: "A",
        explanation: "Couper developed representations showing connectivity and bond order from chemical evidence."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "The key difference between an alkane and a cycloalkane is:",
        image: "",
        options: [
            "A. Cycloalkanes have fewer hydrogens per carbon",
            "B. Alkanes have higher boiling points",
            "C. Cycloalkanes contain double bonds",
            "D. Alkanes form rings"
        ],
        answer: "A",
        explanation: "Open‑chain alkanes CₙH₂ₙ₊₂; cycloalkanes CₙH₂ₙ; ring formation reduces hydrogen count by two."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Which of the following correctly lists scientists in chronological order?",
        image: "",
        options: [
            "A. Berzelius → Wöhler → Kekulé/Couper/Butlerov → Lewis → Pauling → Robinson/Ingold",
            "B. Wöhler → Berzelius → Kekulé → Lewis → Butlerov",
            "C. Berzelius → Lewis → Wöhler → Pauling",
            "D. Kekulé → Berzelius → Wöhler → Ingold"
        ],
        answer: "A",
        explanation: "Chronology: 1806 Berzelius; 1828 Wöhler; 1850s‑60s Kekulé, Couper, Butlerov; 1916 Lewis; 1920s‑30s Pauling; then Robinson/Ingold."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "The systematic name for a three‑carbon alkane is:",
        image: "",
        options: [
            "A. Methane",
            "B. Ethane",
            "C. Propane",
            "D. Butane"
        ],
        answer: "C",
        explanation: "prop‑ = 3; ‑an = saturated → propane."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Organic chemistry is described as having a relatively recent history but enormous future because:",
        image: "",
        options: [
            "A. It is only studied in modern universities",
            "B. Its applications in medicine, energy, and materials continue to expand rapidly",
            "C. It replaces all other sciences",
            "D. It is no longer relevant to biology"
        ],
        answer: "B",
        explanation: "The text notes its growing impact on pharmaceuticals, energy, and daily life for generations to come."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "In the name '2‑methylpropane', the parent chain has how many carbons?",
        image: "",
        options: [
            "A. 2",
            "B. 3",
            "C. 4",
            "D. 5"
        ],
        answer: "B",
        explanation: "prop‑ = 3‑carbon parent; methyl substituent at C‑2."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Which concept was NOT established in the 19th century?",
        image: "",
        options: [
            "A. Tetravalent carbon",
            "B. Vitalism disproof",
            "C. Electron‑pair covalent bonds",
            "D. Structural formulas"
        ],
        answer: "C",
        explanation: "Lewis’s electron‑pair model came in 1916 (20th century); all others were 19th‑century advances."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "The IUPAC naming system evolved directly from the work of:",
        image: "",
        options: [
            "A. Structural theorists like Couper and Butlerov",
            "B. Vitalists like Berzelius",
            "C. Only 20th‑century chemists",
            "D. Physicists studying atoms"
        ],
        answer: "A",
        explanation: "Systematic naming requires understanding structure and connectivity, pioneered by Couper, Butlerov, and Kekulé."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "The formula CH₃CH₂CH=CH₂ corresponds to:",
        image: "",
        options: [
            "A. Butane",
            "B. 1‑butene",
            "C. 2‑butene",
            "D. Propene"
        ],
        answer: "B",
        explanation: "4 carbons; double bond starting at C‑1 → 1‑butene."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Which statement about carbon‑carbon bonds is INCORRECT?",
        image: "",
        options: [
            "A. Single bonds are longer than double bonds",
            "B. Double bonds are stronger than single bonds",
            "C. Carbon forms stable chains due to strong C‑C bonds",
            "D. Carbon‑carbon bonds are always ionic"
        ],
        answer: "D",
        explanation: "Carbon‑carbon bonds are covalent, not ionic."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "The modern definition of organic chemistry excludes compounds traditionally considered inorganic such as:",
        image: "",
        options: [
            "A. Carbonates and oxides",
            "B. Urea and sugars",
            "C. Alkanes and alcohols",
            "D. Proteins and lipids"
        ],
        answer: "A",
        explanation: "By convention, simple carbon oxides, carbonates, and carbides are treated as inorganic despite containing carbon."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "Which scientist’s work linked structural arrangement to chemical behavior?",
        image: "",
        options: [
            "A. Butlerov",
            "B. Wöhler",
            "C. Berzelius",
            "D. Pauling"
        ],
        answer: "A",
        explanation: "Butlerov’s structural theory stated that molecular structure determines chemical properties."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "The lowest locant rule ensures that:",
        image: "",
        options: [
            "A. The name is shortest",
            "B. Positions are assigned the smallest possible numbers",
            "C. The longest chain is chosen",
            "D. Functional groups are ignored"
        ],
        answer: "B",
        explanation: "Numbering is done from whichever end gives the smallest numerical positions for substituents and functional groups."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "The name 'cyclopropane' indicates:",
        image: "",
        options: [
            "A. 3 carbons in a ring with one double bond",
            "B. 3 carbons in a ring, all single bonds",
            "C. Open chain of 3 carbons",
            "D. 3‑carbon alkene"
        ],
        answer: "B",
        explanation: "cyclo‑ = ring; prop‑ = 3; ‑an = saturated → 3‑membered saturated ring."
    },
    {
        topic: "Historic background to organic chemistry",
        question: "The key lesson from Wöhler’s experiment is that:",
        image: "",
        options: [
            "A. Organic compounds have no special origin",
            "B. Inorganic compounds are useless",
            "C. Urea is inorganic",
            "D. Vital force exists in lab reactions"
        ],
        answer: "A",
        explanation: "Organic compounds are governed by the same chemical laws as inorganic matter and can be synthesized artificially."
    }
    ]
};

let examData, currentQ = 0, userAnswers = [], timer = null, timeLeft = 0, examMode = "medium";

// ✅ SAFE RENDER: ONLY RUN IF KATEX IS FULLY READY
function renderAllMath() {
    if (!window.katex || !window.renderMathInElement) return;
    try {
        window.renderMathInElement(document.body, {
            delimiters: [
                {left: "\\(", right: "\\)", display: false},
                {left: "\\[", right: "\\]", display: true}
            ],
            throwOnError: false,
            trust: true,
            strict: false
        });
    } catch (e) {
        console.log("Math render skipped:", e.message);
    }
}

// ✅ RUN ONLY WHEN ENTIRE PAGE + ALL FILES ARE FULLY LOADED
window.addEventListener("load", () => {
    try {
        examData = JSON.parse(localStorage.getItem("currentExam") || "null");
        if (!examData) throw new Error("Pick a course first!");
        examMode = examData.mode || "medium";

        document.getElementById("examCourseName").textContent = `📚 ${examData.subName} EXAMINATION`;

        const active = JSON.parse(localStorage.getItem("cbtActive") || "null");
        if (!active) throw new Error("Login required!");

        const allUsers = JSON.parse(localStorage.getItem("cbtalluser") || "[]");
        window.currentUser = allUsers.find(u => u.matric === active.matric);
        if (!currentUser) throw new Error("User not found — re‑register/login.");

        let qBank = [...(fullQuestionBank[examData.subId] || [])];
        
        // 🆕 FILTER BY SELECTED TOPICS IF ANY
        if(examData.topics && examData.topics.length > 0 && !examData.topics.includes("ALL")){
            qBank = qBank.filter(q=> examData.topics.includes(q.topic || "General"));
        }

        if (!qBank.length) throw new Error(`No questions found for selected topic(s)!`);
        while (qBank.length < examData.qCount) qBank = [...qBank, ...qBank];
        examData.questions = [...qBank].sort(() => Math.random() - 0.5).slice(0, examData.qCount);
        userAnswers = Array(examData.qCount).fill(null);
        timeLeft = examData.time;

        document.getElementById("examPic").src = currentUser.profilePic;
        document.getElementById("examFirstname").textContent = currentUser.firstname;
        document.getElementById("examMatric").textContent = currentUser.matric;

        renderNav();
        showQuestion();
        if (timeLeft > 0) startTimer();
        else document.getElementById("timer").textContent = "∞ Unlimited";

    } catch (err) {
        alert("❌ " + err.message);
        location.href = "index.html";
    }
});

function startTimer() {
    if (timer) clearInterval(timer);
    timer = setInterval(() => {
        if (timeLeft <= 0) {
            clearInterval(timer);
            alert("⏱️ TIME UP! Exam will submit automatically.");
            submitExam();
            return;
        }
        timeLeft--;
        const m = Math.floor(timeLeft / 60);
        const s = timeLeft % 60;
        document.getElementById("timer").textContent = `${m}:${s < 10 ? "0" + s : s}`;
    }, 1000);
}

function showQuestion() {
    const q = examData.questions[currentQ];
    const sel = userAnswers[currentQ];
    document.getElementById("questionBox").innerHTML = `
        <h3>Q${currentQ+1}: ${q.question}</h3>
        ${q.image ? `<img src="${q.image}" alt="Question Image" class="question-img">` : ""}
        <div class="options-list">
            ${q.options.map(opt => `
                <label class="option ${sel === opt[0] ? "selected" : ""}">
                    <input type="radio" name="ans" value="${opt[0]}" 
                           ${sel === opt[0] ? "checked" : ""}
                           onchange="saveAns('${opt[0]}')${examMode === 'instant' ? `;showFeedback('${opt[0]}','${q.answer}','${q.explanation}')` : ''}">
                    ${opt}
                </label>`).join("")}
        </div>`;
    document.getElementById("prevBtn").disabled = currentQ === 0;
    document.getElementById("nextBtn").textContent = currentQ === examData.questions.length - 1 ? "✅ Finish" : "Next ➡️";
    
    setTimeout(renderAllMath, 50);
}

function showFeedback(selected, correct, exp) {
    const fb = document.getElementById("instantFeedback");
    fb.style.display = "block";
    fb.className = `feedback-box ${selected === correct ? "correct" : "wrong"}`;
    fb.innerHTML = `<strong>${selected === correct ? "✅ CORRECT" : "❌ WRONG"}</strong><br>📌 ${exp}`;
    setTimeout(renderAllMath, 50);
}

function toggleCalc() { document.getElementById("calcPanel").classList.toggle("show"); }
function calcInput(v) { document.getElementById("calcDisplay").value += v; }
function calcClear() { document.getElementById("calcDisplay").value = ""; }
function calcBack() { document.getElementById("calcDisplay").value = document.getElementById("calcDisplay").value.slice(0, -1); }
function calcEquals() {
    try {
        let d = document.getElementById("calcDisplay").value
            .replace(/sin/g, "Math.sin").replace(/cos/g, "Math.cos")
            .replace(/tan/g, "Math.tan").replace(/sqrt/g, "Math.sqrt")
            .replace(/log/g, "Math.log10").replace(/ln/g, "Math.log")
            .replace(/pi/g, "Math.PI").replace(/\^/g, "**");
        document.getElementById("calcDisplay").value = eval(d);
    } catch { alert("Calculation error!"); }
}

function saveAns(v) { userAnswers[currentQ] = v; updateNavStyle(); showQuestion(); }
function prevQ() { if (currentQ > 0) { currentQ--; showQuestion(); } }
function nextQ() { if (currentQ < examData.questions.length - 1) { currentQ++; showQuestion(); } }

function renderNav() {
    const n = document.getElementById("qNav"); n.innerHTML = "";
    for (let i = 0; i < examData.questions.length; i++) {
        const b = document.createElement("button");
        b.className = "q-btn"; b.textContent = i + 1;
        b.onclick = () => { currentQ = i; showQuestion(); };
        n.appendChild(b);
    }
}

function updateNavStyle() {
    document.querySelectorAll(".q-btn").forEach((b, i) => {
        b.classList.remove("answered");
        if (userAnswers[i]) b.classList.add("answered");
    });
}

function confirmSubmit() {
    if (confirm("⚠️ Are you sure you want to submit? You cannot change answers after this!")) submitExam();
}

function submitExam() {
    if (timer) clearInterval(timer);
    const score = userAnswers.filter((a, i) => a === examData.questions[i].answer).length;
    currentUser.exams.push({
        subject: examData.subName, score, userAnswers,
        questions: examData.questions, timeLeft: Math.round(timeLeft / 60),
        date: new Date().toLocaleString()
    });
    const all = JSON.parse(localStorage.getItem("cbtalluser"));
    all.splice(all.findIndex(u => u.matric === currentUser.matric), 1, currentUser);
    localStorage.setItem("cbtalluser", JSON.stringify(all));
    alert(`✅ Exam Submitted!\nScore: ${score}/${examData.questions.length} (${Math.round(score/examData.questions.length*100)}%)`);
    location.href = "index.html";
}
