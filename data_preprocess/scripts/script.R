library(reshape2)
library(pathview)
library(KEGGREST)
library(RColorBrewer)
library(rjson)


DATA_PATH = '../data/Expression_Model_All.csv'
JSON_PATH = "../data/cn_per_tumor.json"

json_data <- fromJSON(file=JSON_PATH)
ExprMetabolic = read.table(file = DATA_PATH, sep = ',', header = TRUE, stringsAsFactors = FALSE)


cols=brewer.pal(9,'RdBu')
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


for (tumor in json_data$columns) {
    for (pathway in c("00514")) {
            for (type in c("cs", "cn", "cc")) {
                temp = ExprMetabolic[which(ExprMetabolic$cancer_type == tumor),]
                temp = temp[!duplicated(temp),]
                rownames(temp) = temp$gene
                temp$cancer_type = NULL
                temp$gene = NULL
                to_plot = as.matrix(temp)
                pv.out <- pathview(gene.data = to_plot[,type], pathway.id = pathway, species = "hsa", gene.idtype = "SYMBOL", out.suffix = paste(type, tumor, sep="_"),  
                    kegg.native = T, expand.node = F, split.group = F, same.layer = F, limit = 2, node.sum = "median", low = cols[9],mid = cols[5],high = cols[1])
            }
        }
    }
