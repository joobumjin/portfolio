import styles from "./page.module.css";
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import AddToDriveIcon from '@mui/icons-material/AddToDrive';
import TextSnippetIcon from '@mui/icons-material/TextSnippet';
import EmailIcon from '@mui/icons-material/Email';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import {ExpTile, ProjTile, HyperLink, IconHyperLink,  
  GithubProjLink, ReportLink, DriveLink} from './components/tiles'
import Sidebar from './components/nav';

export default function Home() {
  return (
    <main className={styles.main}>
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />

      <Sidebar 
        sections={[
          { id: '', label: 'intro', subs: [] },
          { id: 'experience', label: 'experience', 
            subs: [
              { id: 'radai', label: 'rad ai' },
              { id: 'kl', label: 'kl' },
              { id: 'ta', label: 'brown cs' },
              { id: 'singh', label: 'singh lab' },
              { id: 'mahmood', label: 'mahmood lab' },
            ]
          },
          { id: 'projects', label: 'projects', 
            subs: [
              { id: 'splat', label: 'yoga splat' },
              { id: 'autograd', label: 'autograd engine' },
              { id: 'train', label: 'train parallel' },
              { id: 'db', label: 'vector db' },
              { id: 'triton', label: 'triton torch' },
              { id: 'graph', label: 'graph sc' },
              { id: 'mae', label: 'mae fine tune' },
              { id: 'imtex', label: 'imtex' },
              { id: 'bertqa', label: 'bertqa' },
            ] 
          },
          { id: 'community', label: 'community', 
            subs: [
              { id: 'daebak', label: 'daebak' },
            ] 
          },
        ]}
      />

      <div className={styles.center}>
        <Stack direction = 'column'
              spacing={{xs: 4, sm: 4, md: 2}} 
              sx={{
                    justifyContent: "center",
                    alignItems: "center",
                  }}
        >
          <div className={styles.intro}>
            <p>{`hi, i'm Bumjin`}</p>
          </div>

          <div className={styles.desc}>
            <p>
              {`
                I'm a Machine Learning Engineer finishing up an MSc in ML/AI @ Brown CS. 
                I love learning about how machines... learn!
                Take a peek below to see my work in multimodal learning, compute performance optimization, and more 👀
              `}
            </p>
          </div>

          <Grid container
                rowSpacing={{xs: 8, sm: 4}}
                columnSpacing={{xs:2, sm: 0, md: 6}}
                columns = {{xs: 2, sm: 2, md: 4}}
                sx={{
                  justifyContent: "center",
                  alignItems: "center",
                  width: '75%'
                }}
          >
            <Grid size={1} display="flex" justifyContent="center">
              <IconHyperLink text={<p>Github</p>} href="https://github.com/joobumjin" icon={<GitHubIcon />} />
            </Grid>
            <Grid size={1} display="flex" justifyContent="center">
              <IconHyperLink text={<p>LinkedIn</p>} href="https://www.linkedin.com/in/bumjin-joo/" icon={<LinkedInIcon />}/>
            </Grid>
            <Grid size={1} display="flex" justifyContent="center">
              <IconHyperLink text={<p>Resume</p>} href="https://drive.google.com/file/d/1WPPkw_HwYCRgov6grcUuc1IzgduGRdpv/view?usp=sharing" icon={<TextSnippetIcon />}/>
            </Grid>
            <Grid size={1} display="flex" justifyContent="center">
              <IconHyperLink text={<p>Email</p>} href="mailto:bumjin.joo@gmail.com" icon={<EmailIcon />}/>
            </Grid>
          </Grid>
        </Stack>
      </div>

      {/* EXPERIENCE */}

      <h1 className={styles.sectionHeader} id="experience">experience</h1>

      <ExpTile 
        org="Radiology AI Lab - RI Hospital"
        id="radai"
        link="https://sites.brown.edu/airadiology/"
        loc="Providence, RI"
        position="Student Researcher"
        date="Oct 2025 - Present"
        skills= {["PyTorch", "Hugging Face", "Python", "Git", "Slurm"]}
      >
        <span className={styles.sub}>
          Exploring latent space adaptation on generalist LLMs to predict pancreatic cancer patient survival outcomes and reaction to treatments.

          Coordinating closely with medical faculty to incorporate textual radiologists&apos; and pathologists&apos; notes, and genomic mutation features.

          Utilizing Mixed Precision, Memory Offloading, and Feature Store techniques to train on and retain very large datasets.
        </span>
      </ExpTile>

      <ExpTile 
        org="KL Convergence"
        id="kl"
        link="https://www.klconvergence.com/"
        loc="Remote"
        position="Machine Learning Engineer"
        date="Dec 2025 - Present"
        skills= {["PyTorch", "Hugging Face", "Pandas", "Git", "vLLM", "uv", "AWS EC2"]}
      >
        <span className={styles.sub}>
          Designing and deploying tailored AI models to automate complex manual business workflows.
          
          Optimizing models for local compute environments, ensuring high fidelity performance without cloud reliance.

          Specifically integrating open weight LLMs like Gemma4 with novel latent modalities for fast and high quality text generations.
        </span>
      </ExpTile>

      <ExpTile 
        org="Brown CS "
        id="ta"
        link="https://cs.brown.edu/"
        loc="Providence, RI"
        position="Course Dev, Teaching Assistant"
        date="May 2022 - May 2026"
        skills= {["Tensorflow", "PyTorch", "Keras", "NumPy", "Jupyter", "Colab", "Pandas", "Git", "Bash"]}
      >
        <span className={styles.sub}>
          <span>
            <h4>Graduate Deep Learning</h4> <p>(Sept 2025 - May 2026)</p>
          </span>
          <ul>
            <li>
              Utilized GitHub Actions to automatically verify internal code functionality on every update
            </li>
            <li>
              Helped students with transformers, autoencoders, diffusion, and more!
            </li>
            <li>
              Prototyped future extensions of coursework including lessons into distributed training (DDP, FSDP) and computation parallelization (CUDA, Triton)
            </li>
          </ul>
        </span>  
          
        <span className={styles.sub}>  
          <span>
            <h4>Computer Vision</h4> <p>(Jan 2025 - May 2025)</p>
          </span>
          <ul>
            <li> Ran extensive unit and system tests on assignments to improve assignment quality for users </li>
            <li> Hosted live debugging and Q&A sessions for conceptual / coding questions during weekly office hours </li>
          </ul>
        </span>

        <span className={styles.sub}>  
          <span>
            <h4>Undergrad + Graduate Deep Learning</h4> <p>(May 2022 - May 2023, Jan 2024 - Dec 2024)</p>
          </span>
          <ul>
            <li>
              Developed and refined course content (informational documents, labs, coding assignments) for 300+ concurrent students
            </li>
            <li>
              Prototyped new ViT assignment which used transformers for generative image captioning
            </li>
            <li>
              Created and introduced Beras (shoot me an email if you want to take a look!): a manual reimplementation of Tensorflow & PyTorch auto-differentiation tools for deep, gradient optimization models
            </li>
            <li>
              Helped students on topics including language modeling, transformers, GANs, and more
            </li>
            <li>
              Mentored student groups through research-style deep learning projects
            </li>
          </ul>
        </span>
      </ExpTile>

      <ExpTile 
        org="Singh Lab @ Brown"
        id="singh"
        link="https://rsinghlab.org/"
        loc="Providence, RI"
        position="Student Researcher"
        date="July 2022 - July 2025"
        skills= {["PyTorch", "Jupyter", "Colab", "Optuna", "Git", "matplotlib", "Slurm", "Bash", "Docker"]}
      >
        <span className={styles.sub}>
          Broadly explored deep learning models for medical analytics, building code to train and optimize models on Brown&apos;s High Performance Computing Cluster. 
          Previously contributed to developing prototypes of multimodal contrastive transformers.
          Developed my Senior Honors Thesis: GraphSC, An Exploration into and Analysis of Graph Networks in Stem Cell Colony Characterization.
        </span>
      </ExpTile>

      <ExpTile 
        org="Mahmood Lab"
        id="mahmood"
        link="https://faisal.ai/"
        loc="Cambridge, MA"
        position="Student Researcher"
        date="July 2022 - July 2025"
        skills= {["PyTorch", "Jupyter", "pandas", "sklearn", "matplotlib"]}
      >
        <span className={styles.sub}>
          Developed Multiple Instance Learning models to make patient survival predictions on gigapixel biopsy images. <HyperLink text="See paper here" href="https://www.sciencedirect.com/science/article/pii/S1535610822003178" />. 
          Additionally trained GAN models to create high resolution biopsy samples to serve as artificial training data for rare cancers
        </span>
      </ExpTile>

      {/* PROJECTS */}

      <h1 className={styles.sectionHeader} id="projects">projects</h1>

      <ProjTile
        name="YogaSplat"
        id="splat"
        ext={<Stack direction={{ xs: 'column', sm: 'row' }} alignItems={{xs: "center", sm: "end"}} spacing={0}>
                <ReportLink href="https://drive.google.com/file/d/15dR2u52O0wm3t0_ctjyrHtfP4D6_ozk1/view?usp=sharing" />
                <GithubProjLink href="https://github.com/mindy-kim/3d-world-models"/>
             </Stack>}
        skills = {["PyTorch", "NumPy", "Jupyter", "Pandas", "matplotlib", "Bash", "Slurm"]}
      >
        <span className={styles.sub}>
          A fast, action-conditioned novel-view generator for pre-existing videos, exploring extensions of 4D Gaussian Splats (4DGS). 
          Designed to generalize 4D Gaussians beyond a single reference video, YogaSplat demonstrates the capability for 4DGS models to encode multiple actions for a single target subject without the need to retrain distinct models.
        </span>
      </ProjTile>

      <ProjTile
        name="AutoGrad"
        id="autograd"
        ext={<Stack direction={{ xs: 'column', sm: 'row' }} alignItems={{xs: "center", sm: "end"}} spacing={0}>
                <GithubProjLink href="https://github.com/joobumjin/autograd_engine"/>
             </Stack>}
        skills = {["PyTorch", "NumPy"]}
      >
        <span className={styles.sub}>
          A custom, PyTorch-esque automatic differentiation engine, where a graph of gradient computation objects automatically compose gradients with Jacobians and manage input and parameter Tensors. 

          <br/> 
          <br/> 

          At the moment, the project implements multilayer perceptrons effectively from just NumPy arrays, and supports a wide array of nonsequential and otherwise non-standard gradient flow architectures.

          <br/> 
          <br/> 

          This project took a lot of research and experimentation in terms of getting familiar with torch autograd, with a lot of focus on the Tensor.grad_fn field.

          It also extensively tested my handle on Object Oriented Programming, relying heavily on parent classes for guaranteed child class behaviour + countless pointers for efficient memory cleanup, as well as Matrix Calculus.

          <br/> 
          <br/> 

          Planned extensions:

          <ul>
            <li>Transformer blocks</li>
            <li>Directly differentiable tensor operations</li>
            <li>Computation and memory peformance profiling</li>
          </ul>
        </span>
      </ProjTile>

      <ProjTile
        name="Training Parallelism"
        id="train"
        ext={<Stack direction={{ xs: 'column', sm: 'row' }} alignItems={{xs: "center", sm: "end"}} spacing={0}>
                <GithubProjLink href="https://github.com/joobumjin/training_parallelism"/>
             </Stack>}
        skills = {["PyTorch", "torch.distributed", "torch.multiprocessing", "NCCL"]}
      >
        <span className={styles.sub}>
          A manual rebuild of techniques for parallelism in model training using torch multiprocessing, with a deep dive into:

          <ul>
            <li>Distributed Data Parallel (DDP)</li>
            <li>FSDP (Fully Sharded Data Parallel)</li>
            <li>Model Parallel</li>
            <li>Pipeline Parallel</li>
          </ul>
          <br/>

          Everything is built using torch.multiprocessing and NCCL ops in torch.distributed
        </span>
      </ProjTile>

      <ProjTile
        name="Vector DB Indexing"
        id="db"
        ext={<Stack direction={{ xs: 'column', sm: 'row' }} alignItems={{xs: "center", sm: "end"}} spacing={0}>
                <GithubProjLink href="https://github.com/joobumjin/vector_db"/>
             </Stack>}
        skills = {["NumPy", "FAISS-CPU", "matplotlib", "scikit-learn"]}
      >
        <span className={styles.sub}>
          Experimentation with vector dabase indexing techniques, and observing their impact on performance and memory footprints.

          I implemented

          <ul>
            <li>a flat index</li>
            <li>an inverse file (IVF) index</li>
            <li>a product quantized (PQ) index</li>
            <li>IVF + PQ index</li>
          </ul>
          FAISS implementations were used as benchmarks. <br /> <br />

          I also add some performance oriented bells and whistles including
          <ul>
            <li>lots of NumPy matrix optimization and some complicated array indexing approaches</li>
            <li>reranking with 4x overretrieval in IVF+PQ</li>
            <li>partitioning before sorting to avoid needlessly sorting bad matches</li>
          </ul>
        </span>
      </ProjTile>

      <ProjTile
        name="Triton Torch"
        id="triton"
        ext={<Stack direction={{ xs: 'column', sm: 'row' }} alignItems={{xs: "center", sm: "end"}} spacing={0}>
                <GithubProjLink href="https://github.com/joobumjin/torch_triton_gpu"/>
             </Stack>}
        skills = {["PyTorch", "NumPy", "Triton"]}
      >
        <span className={styles.sub}>
          A Triton Lang-powered approach to utilizing GPU accelerators for PyTorch-esque layers.
          <br/>
          <br/>

          This project is meant to integrate with the custom AutoGrad project (below) to build up an efficient and performant, GPU enabled deep learning library.

          <br/>
          <br/>

          This project is still very new, and I have many ideas for future work soon, including performance benchmarking, layer fusion, and a look into Flash Attention.
        </span>
      </ProjTile>

      <ProjTile
        name="GraphSC"
        id="graph"
        ext={<Stack direction={{ xs: 'column', sm: 'row' }} alignItems={{xs: "center", sm: "end"}} spacing={0}>
                <ReportLink href="https://drive.google.com/file/u/1/d/1-m_HFV6-Dp_7ZMAOASNqEYBrU09KBUT2/view?usp=sharing"/>
                <GithubProjLink href="https://github.com/joobumjin/GraphSC" />
             </Stack>}
        skills = {["PyTorch", "Weights & Biases", "Jupyter", "Pandas", "matplotlib", "Seaborn", "Bash", "Slurm"]}
      >
        <span className={styles.sub}>
          A mutlitaksing graph-based approach to automated stem cell characterization from microscope imaging with <b>a reduction in average squared error of over 50%</b> in each of 3 target variables when compared to previous state of the art models and modern ViT & Foundation Modeling-based approaches. 
          The training time for the vision encoder was reduced from <b>days to just hours</b>.
          The graph network further achieved rich embeddings, enabling transfer learning onto novel targets with just a linear probe.
        </span>
      </ProjTile>

      <ProjTile
        name="MAE Fine Tuning"
        id="mae"
        ext={<Stack direction={{ xs: 'column', sm: 'row' }} alignItems={{xs: "center", sm: "end"}} spacing={0}>
                <GithubProjLink href="https://github.com/joobumjin/mae_cs2952x"/>
             </Stack>}
        skills = {["Pytorch", "Torch Distributed", "Weights & Biases", "Hugging Face", "Slurm"]}
      >
        <span className={styles.sub}>
          An exploration into the Self Supervised Learning properties of the ViT-based <HyperLink text={"Masked Autoencoder"} href="https://arxiv.org/abs/2111.06377"/>. 

          This project partially reused model code, but also relied on manual rebuilds of the training regimes and <b>Distributed Data Parallel</b> to ensure compatibility with Brown Oscar CCV while <b>reducing training time by over 30%</b>.
          
          ViTMAEs were pretrained to reconstruct unlabled, masked images and fine tuned by linear probing the encoder&apos;s embeddings on a classification task.

          Ablation studies into optimization techniques like using mean pooling encodings instead of classification encodings, linear probe intitialization, choice of optimizer, learning rate decay method, and batch normalization demonstrated the relevance or lack of impact from such techniques in achieving optimal performance.
        </span>
      </ProjTile>

      <ProjTile
        name="ImTex"
        id="imtex"
        ext={<Stack direction={{ xs: 'column', sm: 'row' }} alignItems={{xs: "center", sm: "end"}} spacing={0}>
                <ReportLink href="https://drive.google.com/file/d/16F2uisOPw3CV3Uyaqv39zMeTMSRBynEF/view?usp=sharing"/>
                <DriveLink href="https://drive.google.com/drive/folders/1k2lMFOw1wFnflUApc26V-A7m1Kk2hrtG?usp=sharing"/>
             </Stack>}
        skills = {["Python", "Colab", "PyTorch", "NumPy", "matplotlib"]}
      >
        <span className={styles.sub}>
          A from-scratch language model for converting images of math formulas to their associated LaTeX code. 
          Given a screenshot of a formula, the image encoder - transformer decoder model predicts out a LaTeX formula. 
          Certainly not perfect, but still decoded LaTeX-parsable code quite close to ground truth.
        </span>
      </ProjTile>


      <ProjTile
        name="BertQA"
        id="bertqa"
        ext={<Stack direction={{ xs: 'column', sm: 'row' }} alignItems={{xs: "center", sm: "end"}} spacing={0}>
                <DriveLink href="https://drive.google.com/drive/folders/1k2lMFOw1wFnflUApc26V-A7m1Kk2hrtG?usp=sharing"/>
             </Stack>}
        skills = {["Python", "Google Cloud Platform", "PyTorch", "Hugging Face", "NumPy", "NLTK"]}
      >
        <span className={styles.sub}>
          A repurposed autoregressive language model trained to highlight answers to questions in a body of text. 
          Achieved 89% precision, recall, and f1 score in <b>a span of hours</b> when fine-tuning a general next-token BERT model on the <HyperLink text="SQuAD 2.0 dataset " href="https://rajpurkar.github.io/SQuAD-explorer/"/>.
        </span>
      </ProjTile>

      {/* COMMUITY */}

      <h1 className={styles.sectionHeader} id="community">community involvement</h1>
      
      <ProjTile
        name="DAEBAK Dance Team"
        id="daebak"
        ext={<Stack direction={{ xs: 'column', sm: 'row' }} alignItems={{xs: "center", sm: "end"}} spacing={0}>
                <a className={styles.button} href="https://drive.google.com/drive/folders/1sDu__-1lZsyLlKTf1YJlNAE49XaZiFq9?usp=sharing" target="_blank">
                  <AddToDriveIcon/> <p>Google Drive Sample</p>
                </a>
             </Stack>}
        skills = {["Google Sheets", "SQL", "RegEx", "Google Forms", "Figma"]}
      >
        <span className={styles.sub}>
          <span>
            <h4>Vice Director</h4> <p>(Sept 2024 - May 2025)</p>
          </span>
          <ul>
            <li>
              Developed a real-time system of Google Sheets for our Performer Casting List, Performer Practice Availability Aggregation, and Audience Member Ticket Aggregation

              <ul>
                <li>
                  <b>efficiently and automatically aggregated information</b> through spreadsheet manipulation techniques (Sheets Custom Functions, SQL, RegEx)
                </li>

                <li>
                  A/B tested forms to encourage faster response times from members 
                </li>

                <li>
                  <b>visualized aggregated availability</b> with custom filter rules into easily understood calendars
                </li>

                <li>
                  <b>reduced leadership workload by weeks</b>
                </li>
              </ul>
            </li>
            <li>
              Coordinated member availability to schedule practice and performance spaces from Brown University campus, averaging 8 hours of booked practice spaces per week 
            </li>
            <li>
              Managed over 100 different performers in 30 unique pieces 
            </li>
            <li>
              Flexibly adapted to diverse tasks as needed (Figma graphic design, social media management, performance media editing)
            </li>
          </ul>
        </span>

        <span className={styles.sub}>
          <span>
            <h4>Performer, Teacher</h4> <p>(Sept 2021 - May 2025)</p>
          </span>
          <ul>
            <li>
              Hosted dance workshops to teach community members selected pieces of choreography
            </li>
            <li>
              Performed at annual show case with over 800 audience members over 2 nights. <HyperLink text="Check it out here!" href="https://www.youtube.com/watch?v=XK6OhebFJ5k&list=PL5gZzQCnHAxHn6H6bmpQMIhFfGquDgnBo"/>
            </li>
            <li>
              Designed stage lighting and animations for select pieces 
            </li>
          </ul>
        </span>
      </ProjTile>
      
    </main>
  );
}
