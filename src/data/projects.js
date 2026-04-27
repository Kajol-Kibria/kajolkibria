export const projects = [
  // {
  //   slug: 'ai-driven-molecular-docking-study',
  //   title: 'AI-Driven Molecular Docking Study',
  //   category: 'Computer-Aided Drug Design',
  //   description:
  //     'Investigating potential inhibitors for specific cancer targets using AutoDock Vina and evaluating binding affinities with machine learning algorithms.',
  //   image:
  //     'https://images.unsplash.com/photo-1614935151651-0bea6508abb0?auto=format&fit=crop&q=80&w=800',
  //   tags: ['AutoDock Vina', 'PyMOL', 'Python', 'ML Models'],
  //   overview:
  //     'This study combines classical molecular docking with modern machine learning to identify and rank small-molecule inhibitors against validated oncology targets. By integrating computational chemistry with data-driven scoring, the pipeline reduces reliance on expensive wet-lab screening while maintaining high predictive accuracy.',
  //   methodology: [
  //     'Target protein structures retrieved from the Protein Data Bank (PDB) and prepared using UCSF Chimera for charge assignment and protonation.',
  //     'Ligand libraries curated from PubChem and ZINC databases, filtered by drug-likeness (Lipinski\'s Rule of Five) and ADMET predictions.',
  //     'Molecular docking simulations performed with AutoDock Vina to compute binding affinities and identify top poses.',
  //     'Post-docking analysis and interaction visualization carried out in PyMOL and Discovery Studio Visualizer.',
  //     'Machine learning models (Random Forest, Gradient Boosting) trained on docking scores and molecular descriptors to re-rank candidates.',
  //   ],
  //   tools: [
  //     'AutoDock Vina',
  //     'PyMOL',
  //     'Discovery Studio Visualizer',
  //     'UCSF Chimera',
  //     'PubChem',
  //     'ZINC Database',
  //     'Python',
  //     'Scikit-learn',
  //     'Pandas',
  //     'RDKit',
  //   ],
  //   outcomes: [
  //     'Built a repeatable workflow for screening candidate molecules and comparing binding affinity profiles.',
  //     'Identified a shortlist of promising lead compounds with favorable predicted binding energies.',
  //     'Developed early-stage predictive pipelines to rank compounds before expensive wet-lab experiments.',
  //   ],
  //   futureWork:
  //     'Extend the pipeline with molecular dynamics simulations for stability validation and explore deep-learning architectures (graph neural networks) for improved activity prediction.',
  // },
  // {
  //   slug: 'crispr-gene-editing-predictor',
  //   title: 'CRISPR Gene Editing Predictor',
  //   category: 'Bioinformatics & Genetics',
  //   description:
  //     'A computational pipeline designed to predict off-target effects in CRISPR-Cas9 applications by analyzing genomic sequences.',
  //   image:
  //     'https://images.unsplash.com/photo-1579165466741-7f35e4755660?auto=format&fit=crop&q=80&w=800',
  //   tags: ['Bioinformatics', 'Python', 'R', 'Genomics Data'],
  //   overview:
  //     'CRISPR-Cas9 has transformed gene editing, but off-target cleavage remains a critical safety concern. This project develops a computational framework that evaluates guide-RNA specificity, predicts likely off-target sites across the genome, and scores them by potential biological impact — enabling safer experimental design before any laboratory work begins.',
  //   methodology: [
  //     'Reference genomes obtained from NCBI and Ensembl; indexed for rapid sequence alignment with Bowtie2.',
  //     'Guide-RNA candidates generated using established design rules (GC content, seed region constraints, PAM compatibility).',
  //     'Off-target sites identified through mismatch-tolerant alignment against the full genome.',
  //     'Scoring model built on published off-target datasets (GUIDE-seq, CIRCLE-seq) using logistic regression and ensemble methods.',
  //     'Results visualized with custom R scripts and genome browser integration for positional context.',
  //   ],
  //   tools: [
  //     'Python',
  //     'R',
  //     'Bioconductor',
  //     'Bowtie2',
  //     'Genome browsers',
  //     'NCBI resources',
  //     'Ensembl',
  //     'Jupyter',
  //     'ggplot2',
  //   ],
  //   outcomes: [
  //     'Structured a review-based framework for evaluating risk, precision, and translational potential in CRISPR interventions.',
  //     'Created analysis notes and reproducible mini-workflows for sequence-based interpretation.',
  //     'Achieved strong concordance between predicted high-risk off-target loci and published experimental datasets.',
  //   ],
  //   futureWork:
  //     'Incorporate epigenomic features (chromatin accessibility, methylation status) to improve tissue-specific off-target predictions, and integrate the pipeline into an interactive web dashboard.',
  // },
];
