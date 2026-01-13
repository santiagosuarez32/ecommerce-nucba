--
-- PostgreSQL database dump
--

\restrict 2Gtkc0c5M55AvTSvO783h0SnPvcYRTYxPH7jYxpU3vcO83XTE1n1DPbtXTfBdFf

-- Dumped from database version 16.11 (Debian 16.11-1.pgdg13+1)
-- Dumped by pg_dump version 16.11 (Debian 16.11-1.pgdg13+1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: Admin; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."Admin" (
    id text NOT NULL,
    email text NOT NULL,
    password text NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: Product; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public."Product" (
    id text NOT NULL,
    name text NOT NULL,
    description text,
    price integer NOT NULL,
    image text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    category text,
    discount integer,
    flavor text,
    "onSale" boolean DEFAULT false NOT NULL,
    stock integer,
    slug text
);


--
-- Name: _prisma_migrations; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public._prisma_migrations (
    id character varying(36) NOT NULL,
    checksum character varying(64) NOT NULL,
    finished_at timestamp with time zone,
    migration_name character varying(255) NOT NULL,
    logs text,
    rolled_back_at timestamp with time zone,
    started_at timestamp with time zone DEFAULT now() NOT NULL,
    applied_steps_count integer DEFAULT 0 NOT NULL
);


--
-- Data for Name: Admin; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public."Admin" (id, email, password, "createdAt") FROM stdin;
cmkalkzv60000bff4kq1e6bki	admin@admin.com	$2b$10$s4Tzba2kg3BGR15VM8OCgu9M/N8raEtpbDRJRebVOUxUgaaOGxlYy	2026-01-12 03:22:50.131
\.


--
-- Data for Name: Product; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public."Product" (id, name, description, price, image, "createdAt", category, discount, flavor, "onSale", stock, slug) FROM stdin;
cmkcqy4sl0008bffstavr6wft	Star Nutrition - Creatina Monohydrate Doypack	CREATINE MONOHYDRATE\r\nULTRAMICRONIZED | 100% PURA | AUMENTA EL VOLUMEN Y LA RESISTENCIA\r\nSuplemento dietario a base de Creatina Monohidrato.\r\n\r\nDescripción\r\nLa creatina micronizada es la unión de tres aminoácidos que ofrece mayores ventajas que la creatina normal, mejorando su asimilación.\r\nLa creatina monohidrato es recomendada durante un plan de entrenamiento para aumentar la fuerza, resistencia y recuperación.\r\n\r\nModo de uso\r\nDurante los primeros 4 días, consumir 4 porciones diarias, y los días siguientes consumir una o dos porciones diarias preferentemente con el estómgo vacío.\r\n\r\n*Este producto es un suplemento dietario, no es un medicamento. Suplementa dietas insuficientes. Consulte a su médico y/o farmacéutico.\r\n\r\nAviso legal\r\n• Edad mínima recomendada: 18 años.\r\n• Este producto es un suplemento dietario, no es un medicamento. Suplementa dietas insuficientes. Consulte a su médico y/o farmacéutico.	37400	/uploads/products/60469414-a47c-494b-bcb9-877f77ee0486.webp	2026-01-13 15:28:33.476	Creatina	5	Sin sabor	t	\N	star-nutrition-creatina-monohydrate-doypack
cmkc4exm70000bf8scjlfltem	ENA Whey Protein True Made 1000 gr.	TRUEMADE WHEY PROTEIN es la nueva fórmula avanzada baja en carbohidratos, baja en grasa y mas proteína que te ofrece el laboratorio Ena Sports, contiene una mezcla proteica de concentrado y aislado de suero de máxima pureza, con una rápida absorción y una excelente calidad, garantizando una efectiva y rápida recuperación del tejido muscular. Aporta los aminoacidos y micronutrientes que son claves en la dieta de cualquier deportista. Ademas, favorece la recuperacion y definicion muscular, maximizando fuerza y potencia. Aporte aminoacidos esenciales para mejorar la definicion muscular. La proteína aislada logra un mayor porcentaje de pureza debido a su proceso de ultrafiltrado, que proporciona un mayor nivel de proteínas bajo en lactosa y grasa , esto provocará una mayor optimización y absorción del producto con mas velocidad. Tomar 1 medida (31ge.) con 250 ml de agua o leche descremada post-entrenamiento o bien por la noche antes de ir a dormir en caso de no realizar actividad física. Mantener el envase perfectamente cerrado en lugar fresco y seco, no exponer al sol. No utilizar en caso de embarazo, lactancia ni en niños. Mantener fuera del alcance de los niños. Este producto está indicado para personas que realizan una actividad física que requiere un aporte de calorías diarias superior al promedio de la población (2000 cal./día). Consulte a su médico antes de consumir este producto. Su consumo debe realizarse bajo estricto control médico.	56000	/uploads/products/f7376029-baa6-4300-ba70-27c1f1846e92.webp	2026-01-13 04:57:46.154	Proteina	20	Chocolate	t	0	ena
cmkcqrzgf0002bffsbeont5rf	NF NUTRITION Creatina Pura 300gr.	NF NUTRITION Creatina Pura 300gr. es un suplemento diseñado para potenciar tu rendimiento físico. Elaborada con creatina de la más alta calidad, esta fórmula ayuda a aumentar la producción de ATP, mejorando la energía y la fuerza en entrenamientos intensos.\r\n\r\nBeneficios clave: - Mejora la recuperación muscular tras el ejercicio. - Aumenta la resistencia en actividades de alta demanda. - 100% pura y micronizada para una absorción óptima.\r\n\r\nUso recomendado: Mezclar 5g en tu bebida preferida antes o después del entrenamiento.	37300	/uploads/products/a2d136f8-dfaa-4e39-80dc-56b809b5dfdf.webp	2026-01-13 15:23:46.622	Creatina	20	Chocolate	t	\N	nf-nutrition-creatina-pura-300gr
cmkcqz6jk0009bffsrbnbp3mc	STAR NUTRITION Creatina 300 gr.	La creatina monohidrato de Star Nutrition ayuda a fabricar más combustible para el músculo en forma de ATP, esto asegura que los músculos trabajen más rápido durante más tiempo, y también que se recuperen más rápido luego del entrenamiento intenso. STAR NUTRITION CREATINE MONOHIDRATE es 100% pura creatina micronizada de máxima absorción USP grado farmacológico. La creatina micronizada es la unión de tres aminoácidos que ofrece mayores ventajas que la creatina normal, mejorando su asimilación. Es recomendada durante un plan de entrenamiento para aumentar las fuerza, resistencia y recuperación. • Antes del entrenamiento previene la fatiga muscular. • Luego del entrenamiento recupera la masa muscular. • Aumento de energía. • Aumento muscular. • Prevención de fatiga muscular. 5 g. por día.(Una cuchara de Té) en tu bebida preferida. La toma puede variar dependiendo de la necesidad, consulte a su especialista. No consumir en caso de ser diabetico. Personas de edad o con enfermedades deberan consultar consu medico antes de consumir este producto.	34100	/uploads/products/e10ddd0f-8b61-4397-b9e2-16adf3d43c58.webp	2026-01-13 15:29:22.398	Creatina	15	Sin sabor	t	\N	star-nutrition-creatina-300-gr
cmkcr023w000abffsnx5faoph	ONE FIT - Doypack Classic Whey Protein 907g		28700	/uploads/products/6cbba0a8-d94f-4d15-a7d2-92d564c867e9.webp	2026-01-13 15:30:03.294	Proteina	30	Chocolate	t	\N	one-fit-doypack-classic-whey-protein-907g
cmkcr0ve9000bbffsuumga8gl	Advanced Whey Protein (1000 gr.) (33 sv.)		48700	/uploads/products/fed897e9-82aa-4a27-b160-b7046ba6a416.webp	2026-01-13 15:30:41.264	Proteina	15	Chocolate	t	\N	advanced-whey-protein-1000-gr-33-sv
cmkcr1ffi000cbffsbucmavzj	ONE FIT Creatina Micronizada (200 gr.) (40 sv.)		29000	/uploads/products/ac4b10a9-6b3d-4747-9749-47aea36d9bda.webp	2026-01-13 15:31:07.23	Creatina	5	Sin sabor	t	\N	one-fit-creatina-micronizada-200-gr-40-sv
cmkcqx6au0007bffs0i6qmsji	NF NUTRITION PRIME Proteon Ultrawhey 909 gr	Creada con ingredientes de máxima pureza, contiene un blend de enzimas digestivas, peptidina y parapolina, para ofrecer niveles altos de biodisponibilidad, además su optimo perfil de aminoácidos esenciales y de cadena ramificada (BCAA) dando como resultado una rápida y efectiva absorción, garantizando la máxima recuperación del tejido muscular. PROTEON ULTRAWHEY, es baja en grasas, carbohidratos, lactosa y sin azúcar. • INGESTA RECOMENDADA Consumir una porción luego de finalizado el entrenamiento o en cualquier momento del día para cubrir las necesidades proteicas. • PREPARACIÓN Mezclar una medida (30g/1 scoop) en al menos 250ml de agua, leche o bebida de preferencia. Varíe la temperatura y cantidad de líquido para ajustar el sabor y textura del batido. Otros modos de consumo: Se puede mezclar con agua caliente que no supere los 60ºC para sus bebidas como café o capuchino. Puede adicionarse a recetas de tortas, tortillas. Consultar más recetas en nuestra web.	47700	/uploads/products/8a13941a-b2ce-4cd3-9b06-b744e8066fd8.webp	2026-01-13 15:27:48.773	Proteina	10	Chocolate	t	\N	nf-nutrition-prime-proteon-ultrawhey-909-gr
\.


--
-- Data for Name: _prisma_migrations; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public._prisma_migrations (id, checksum, finished_at, migration_name, logs, rolled_back_at, started_at, applied_steps_count) FROM stdin;
6699f207-d6d1-4dcf-b196-f63fdd171ecd	3b43465746b3fa5094dfc2fa18a5183d2352eaf15d63a1ff5c4639f8d4a2d255	2026-01-12 00:46:15.303395+00	20260112004615_init	\N	\N	2026-01-12 00:46:15.268798+00	1
c64f912b-c82d-42d0-9cfa-ba37ee4125ba	389ae8a1fc9f54d8bb7fb39cc49a5b1cd88575e137ac123bf5ca1001f101e15d	2026-01-12 03:02:41.690326+00	20260112030241_add_category_and_description	\N	\N	2026-01-12 03:02:41.673909+00	1
f219b880-55f8-4057-8788-325bf0905a32	dc66925768146186cb3480e0a2d24e3f767349b39d0293e68be060dd4a50a29e	2026-01-12 03:18:16.474995+00	20260112031816_add_admin_auth	\N	\N	2026-01-12 03:18:16.443856+00	1
978a42e6-6f8b-417e-b7ac-07fcf1d03d02	dcaea227b8ace7a27238ff9718a122a34871c8ae4bba3d74bfaea60e3f9ad564	2026-01-13 04:51:41.457551+00	20260113045141_add_flavor_and_discount	\N	\N	2026-01-13 04:51:41.424739+00	1
d459a29c-5d83-4e4a-b462-6df8bc7eb351	e6e1da2bd8954026923ba16627e6645a36291e08daee8c6a4206516f7424b391	2026-01-13 04:54:41.65882+00	20260113045441_add_stock_to_product	\N	\N	2026-01-13 04:54:41.642393+00	1
ad62e005-f77b-4e10-915f-b2ce62b7facd	41566f19051b916341d22b8dd899a0f009792d1f680a38a80ddf69b37f882bd3	2026-01-13 05:43:08.523157+00	20260113054308_add_slug_nullable	\N	\N	2026-01-13 05:43:08.498302+00	1
\.


--
-- Name: Admin Admin_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Admin"
    ADD CONSTRAINT "Admin_pkey" PRIMARY KEY (id);


--
-- Name: Product Product_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public."Product"
    ADD CONSTRAINT "Product_pkey" PRIMARY KEY (id);


--
-- Name: _prisma_migrations _prisma_migrations_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._prisma_migrations
    ADD CONSTRAINT _prisma_migrations_pkey PRIMARY KEY (id);


--
-- Name: Admin_email_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "Admin_email_key" ON public."Admin" USING btree (email);


--
-- Name: Product_slug_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX "Product_slug_key" ON public."Product" USING btree (slug);


--
-- PostgreSQL database dump complete
--

\unrestrict 2Gtkc0c5M55AvTSvO783h0SnPvcYRTYxPH7jYxpU3vcO83XTE1n1DPbtXTfBdFf

