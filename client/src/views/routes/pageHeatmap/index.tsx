import React, { Component } from "react";
import { DropdownItemProps, Grid } from "semantic-ui-react";

import { handle_api_call } from "../../../utils/request_handler";
import { urlComparisionData, urlPathwayGene } from "../../../utils/api";
import {
	TypeComparisionData,
	OPTIONS,
	ROUTE_ERROR
} from "../../../utils/constants";

import { browserHistory } from "../../../utils/browser_history";
import { HeatMapPlot } from "./plot";
import { HeatMapMenu } from "./menu";

export interface MappingPathwayGene extends DropdownItemProps {
	data: number[];
}

interface State {
	is_fetching_data_comparision: boolean;
	data_comparision: TypeComparisionData;
	map_gene_pathway: MappingPathwayGene[];
	to_filter_genes: boolean;
	currentComparisionTypeOption: DropdownItemProps;
	currentGeneOption: MappingPathwayGene;
}

export class HeatMapPage extends Component<{}, State> {
	constructor(props: {}) {
		super(props);

		this.state = {
			is_fetching_data_comparision: false,
			data_comparision: {
				columns: [],
				values: [],
				index: [],
				kegg_id: [],
				abbr: []
			},
			map_gene_pathway: [],
			to_filter_genes: false,
			currentComparisionTypeOption: OPTIONS[0],
			currentGeneOption: { text: "", value: "", data: [] }
		};
	}

	componentDidMount() {
		/*
		 * get data for mapping genes to pathways
		 */
		handle_api_call(urlPathwayGene()).then(response =>
			this.setState({
				map_gene_pathway: response.data,
				currentGeneOption: response.data[0]
			})
		);

		/*
		 * get heatmap data for each comparision type
		 */
		this.call_backend_comparisionUrl();
	}

	/**
	 * call backend api for `comparision` data
	 */
	call_backend_comparisionUrl = () => {
		this.setState({ is_fetching_data_comparision: true });
		handle_api_call(
			urlComparisionData(
				this.state.currentComparisionTypeOption.value as string
			)
		)
			.then(resp => this.setState({ data_comparision: resp.data }))
			.catch(_ => browserHistory.push(ROUTE_ERROR))
			.finally(() =>
				this.setState({ is_fetching_data_comparision: false })
			);
	};

	/**
	 * update the current `comparision` type
	 */
	update_comparisionTypeOption = (value: string) =>
		this.setState(
			{
				currentComparisionTypeOption: OPTIONS.filter(
					option => option.value === value
				)[0]
			},
			() => this.call_backend_comparisionUrl()
		);

	/**
	 * whether to filter pathways by genes
	 */
	toggle_toFilterGenes = () =>
		this.setState({ to_filter_genes: !this.state.to_filter_genes });

	/**
	 * update the current `gene` to filter on
	 */
	update_geneOption = (value: string) =>
		this.setState({
			currentGeneOption: this.state.map_gene_pathway.filter(
				option => option.value === value
			)[0]
		});

	render() {
		return this.state.data_comparision.columns.length > 0 &&
			this.state.currentGeneOption ? (
			<>
				<Grid.Row centered>
					<Grid.Column computer={8} mobile={15} textAlign="left">
						<HeatMapMenu
							update_comparisionTypeOption={
								this.update_comparisionTypeOption
							}
							toggle_toFilterGenes={this.toggle_toFilterGenes}
							update_geneOption={this.update_geneOption}
							{...this.state}
						/>
					</Grid.Column>
				</Grid.Row>
				<Grid.Row centered>
					<Grid.Column widescreen={12} tablet={15}>
						<HeatMapPlot {...this.state} />
					</Grid.Column>
				</Grid.Row>
			</>
		) : null;
	}
}
