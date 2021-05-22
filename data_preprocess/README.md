# Data pre processing

## prerequisite

-   same `requirements.txt` as that in `server` folder.

## folder structure

```
.
+-- source
| +-- ...< data files >
+-- output
| +-- ...< data files >
+-- generate_product_score.py
+-- generate_data.py
+-- **scores**.py
+-- **filters**.py
+-- **deconvValues**.py
+-- **contants**.py
```

## source

-   run the following command to generate `id_mapping_db.csv`

    ```bash
    python generate_kegg_id_mappings.py
    ```

-   run the following command to generate `exp.csv`

    ```bash
    python merge_ind_all.py
    ```

-   all other source files received from Neha

    -   in `source/downloaded` folder

        -   CS_ind.csv
        -   pancancer_CS_all.csv
        -   source/CS_ind.csv
        -   CN_ind.csv
        -   pancancer_CN_all.csv
        -   source/CN_ind.csv
        -   CC_ind.csv
        -   pancancer_CC_all.csv
        -   source/CC_ind.csv
        -   exp_ind.csv
        -   exp_all_cns.csv
        -   exp_all_ccle.csv

    -   in `source/`
        -   genes_set_wise.csv
        -   these files are different than those in 'downloaded' (don't remember why)
            -   CS_ind.csv
            -   CN_ind.csv
            -   CC_ind.csv

## output

-   banner.json
-   exp.csv
-   fold_change_per_tumortype.json
-   mapping_comparisiontype_columnname.json
-   mapping_gene_pathways.json
-   mapping_pathway_genes.json
-   tumor_abbr.json

## scripts

1. ```bash
   python generate_data.py
   ```
2. ```bash
   ./generate_images.sh
   ```
