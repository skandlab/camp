library(reshape2)
library(pathview)
library(KEGGREST)
library(rjson)


DATA_PATH = './data/exp.csv'
JSON_PATH = "./data/tumor_abbr.json"

json_data <- fromJSON(file=JSON_PATH)
ExprMetabolic = read.table(file = DATA_PATH, sep = ',', header = TRUE, stringsAsFactors = FALSE)


cols = list(cs=c("#B2182B", "#FFFFFF", "#214FAC"),
            cn=c("#B2182B", "#FFFFFF", "#33A02C"),
            cc=c("#B2182B", "#FFFFFF", "#4D2055"))
data(gene.idtype.list)
data(gene.idtype.bods)

ExprMetabolic$cs = ExprMetabolic$cancer - ExprMetabolic$stroma
ExprMetabolic$cn = ExprMetabolic$cancer - ExprMetabolic$normal
ExprMetabolic$cc = ExprMetabolic$cancer - ExprMetabolic$ccle

ExprMetabolic$cancer = NULL
ExprMetabolic$stroma = NULL
ExprMetabolic$normal = NULL
ExprMetabolic$ccle = NULL
ExprMetabolic$ReconGeneName = NULL
ExprMetabolic$entrezgene = NULL
ExprMetabolic = ExprMetabolic[!duplicated(ExprMetabolic),]

setwd("./images/")
for (tumor in json_data$tumorOptions) {
    tumor = tumor$value
    for (pathway in json_data$pathwayOptions) {
        pathway = pathway$value
            for (type in c("cs", "cn", "cc")) {
                temp = ExprMetabolic[which(ExprMetabolic$cancer_type == tumor),]
                temp = temp[!duplicated(temp),]
                rownames(temp) = temp$gene
                temp$cancer_type = NULL
                temp$gene = NULL
                to_plot = as.matrix(temp)
                pv.out <- pathview(gene.data = to_plot[,type], pathway.id = pathway, species = "hsa", gene.idtype = "SYMBOL", out.suffix = paste(type, tumor, sep="_"),  
                    kegg.native = T, expand.node = F, split.group = F, same.layer = F, limit = 2, node.sum = "median", low = cols[[type]][3], mid = cols[[type]][2], high = cols[[type]][1])
            }
        }
    }
