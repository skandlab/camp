import React, { Component } from "react";
import { DropdownItemProps, Grid, Loader, Dimmer } from "semantic-ui-react";

import {
	urlComparisionData,
	urlPathwayGene,
	routeInfo,
	urlPathwayCompareInfoData
} from "../../../utils/api";
import {
	TypeComparisionData,
	OPTIONS,
	ROUTE_ERROR,
	TypeRouterProps,
	ROUTE_HEATMAP,
	TypeInfoData
} from "../../../utils/constants";

import { browserHistory } from "../../../utils/browser_history";
import { HeatMapPlot } from "./plot";
import { HeatMapMenu } from "./menu";
import { RouteComponentProps } from "react-router";
import axios from "axios";
import { GridColumn } from "../../styled/gridColumn";
import { PathwayBrowseImages } from "../../styled/pathwayBrowseImages";

interface Props extends RouteComponentProps<TypeRouterProps> {}

export interface MappingPathwayGene extends DropdownItemProps {
	data: number[];
}

interface State {
	/* required for intial render */
	/*
	for menu
	*/
	data_mapGenePathway: MappingPathwayGene[];
	currentComparisionTypeOption: DropdownItemProps;
	currentGeneOption: MappingPathwayGene;
	to_filter_genes: boolean;

	/*
	for heatmap
	*/
	is_fetching_data_comparision: boolean;
	data_heatmap: TypeComparisionData;

	/* on heatmap click */
	/*
	for image
	*/
	currentPathwayId: string;
	currentTumorType: string;
	loadingHeatmap: boolean;

	/*
	for barplot
	*/
	data_barplot: TypeInfoData[];
}

export class HeatMapPage extends Component<Props, State> {
	constructor(props: Props) {
		super(props);

		this.state = {
			is_fetching_data_comparision: false,
			data_heatmap: {
				columns: [],
				values: [],
				index: [],
				kegg_id: [],
				abbr: []
			},
			data_mapGenePathway: [],
			to_filter_genes: false,
			currentComparisionTypeOption: OPTIONS[0],
			currentGeneOption: { text: "", value: "", data: [] },
			currentPathwayId: "",
			currentTumorType: "",
			data_barplot: [],
			loadingHeatmap: false
		};
	}

	/*
	 * get data for mapping genes to pathways
	 * get heatmap data for each comparision type
	 * update default filtergene to first data in response
	 *
	 * if url is with params, override default values
	 */
	componentDidMount() {
		// get data
		axios
			.all([
				axios.request(urlPathwayGene()),
				axios.request(
					urlComparisionData(
						this.state.currentComparisionTypeOption.value as string
					)
				)
			])
			.then(resp => {
				this.setState({
					data_mapGenePathway: resp[0].data,
					data_heatmap: resp[1].data,
					currentGeneOption: resp[0].data[0]
				});
			})
			.catch(_ => browserHistory.push(ROUTE_ERROR));

		if (this.props.location.pathname !== ROUTE_HEATMAP) {
			this.setState({
				currentComparisionTypeOption: OPTIONS.filter(
					val => val.value === this.props.match.params.comparisionType
				)[0],
				currentPathwayId: this.props.match.params.pathwayId,
				currentTumorType: this.props.match.params.tumorType
			});
		}
	}

	/**
	 * update the current `comparision` type changes
	 *
	 * update current `comparision type`
	 * get new comparision data
	 */
	update_comparisionTypeOption = (value: string) =>
		this.setState(
			{
				currentComparisionTypeOption: OPTIONS.filter(
					option => option.value === value
				)[0]
			},
			() => {
				this.setState({ is_fetching_data_comparision: true });
				axios(
					urlComparisionData(
						this.state.currentComparisionTypeOption.value as string
					)
				)
					.then(resp => this.setState({ data_heatmap: resp.data }))
					.catch(_ => browserHistory.push(ROUTE_ERROR))
					.finally(() =>
						this.setState(
							{ is_fetching_data_comparision: false },
							() => browserHistory.push(ROUTE_HEATMAP)
						)
					);
			}
		);

	/**
	 * whether to filter pathways by genes
	 * no data change
	 */
	toggle_toFilterGenes = () =>
		this.setState({ to_filter_genes: !this.state.to_filter_genes });

	/**
	 * update the current `gene` to filter on
	 * no data change
	 */
	update_geneOption = (value: string) =>
		this.setState({
			currentGeneOption: this.state.data_mapGenePathway.filter(
				option => option.value === value
			)[0]
		});

	/**
	 * when heatmap is click
	 *
	 * update pathwayId, tumorType
	 * get barplot data as well
	 * also change route
	 */
	handleHeatmapClick = (pathwayId: string, tumorType: string) =>
		// update pathwayId, tumorType
		this.setState(
			{
				currentPathwayId: pathwayId,
				currentTumorType: tumorType,
				loadingHeatmap: true
			},
			() =>
				// get barplot data as well
				axios(
					urlPathwayCompareInfoData({
						comparisionType: this.state.currentComparisionTypeOption
							.value as string,
						tumorType: this.state.currentTumorType,
						pathwayId: this.state.currentPathwayId
					})
				)
					.then(resp =>
						setTimeout(
							() =>
								this.setState(
									{
										data_barplot: resp.data,
										loadingHeatmap: false
									},
									// change route
									() =>
										browserHistory.push(
											routeInfo(
												this.state
													.currentComparisionTypeOption
													.value as string,
												this.state.currentPathwayId,
												this.state.currentTumorType
											)
										)
								),
							500
						)
					)
					.catch(_ => browserHistory.push(ROUTE_ERROR))
		);

	render() {
		return this.state.data_heatmap.columns.length > 0 &&
			this.state.currentGeneOption ? (
			<>
				<Grid.Row centered>
					<GridColumn textAlign="left">
						<HeatMapMenu
							update_comparisionTypeOption={
								this.update_comparisionTypeOption
							}
							toggle_toFilterGenes={this.toggle_toFilterGenes}
							update_geneOption={this.update_geneOption}
							{...this.state}
						/>
					</GridColumn>
				</Grid.Row>
				<Grid.Row centered>
					<GridColumn>
						<HeatMapPlot
							{...this.state}
							handleHeatmapClick={this.handleHeatmapClick}
						/>
					</GridColumn>
				</Grid.Row>
				{this.props.location.pathname !== ROUTE_HEATMAP && (
					<PathwayBrowseImages
						imageData={[this.state.currentComparisionTypeOption]}
						barPlotData={this.state.data_barplot}
						pathwayId={this.state.currentPathwayId}
						tumorType={this.state.currentTumorType}
					/>
				)}
			</>
		) : (
			<Dimmer active page>
				<Loader size="big" />
			</Dimmer>
		);
	}
}
