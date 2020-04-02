import React, { Component } from "react";
import { DropdownItemProps, Grid, Loader, Dimmer } from "semantic-ui-react";

import { handle_api_call } from "../../../utils/request_handler";
import {
	urlComparisionData,
	urlPathwayGene,
	routeInfo
} from "../../../utils/api";
import {
	TypeComparisionData,
	OPTIONS,
	ROUTE_ERROR,
	TypeRouterProps,
	ROUTE_HEATMAP
} from "../../../utils/constants";

import { browserHistory } from "../../../utils/browser_history";
import { HeatMapPlot } from "./plot";
import { HeatMapMenu } from "./menu";
import { RouteComponentProps } from "react-router";
import { ImageBarplot } from "./image_barplot";
import axios from "axios";
import { GridColumn } from "../../designSystem/gridColumn";

interface Props extends RouteComponentProps<TypeRouterProps> {}

export interface MappingPathwayGene extends DropdownItemProps {
	data: number[];
}

interface State {
	is_fetching_data_comparision: boolean;
	to_filter_genes: boolean;
	data_heatmap: TypeComparisionData;
	data_mapGenePathway: MappingPathwayGene[];
	currentComparisionTypeOption: DropdownItemProps;
	currentGeneOption: MappingPathwayGene;
	currentPathwayId: string;
	currentTumorType: string;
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
			currentTumorType: ""
		};
	}

	myRef = React.createRef<HTMLDivElement>();

	componentDidMount() {
		/*
		 * get data for mapping genes to pathways
		 * get heatmap data for each comparision type
		 */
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
					currentGeneOption: resp[0].data[0],
					data_heatmap: resp[1].data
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

	componentDidUpdate() {
		if (this.myRef.current !== null) {
			window.scrollTo(0, this.myRef.current.offsetTop);
		}
	}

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
			() => {
				this.setState({ is_fetching_data_comparision: true });
				handle_api_call(
					urlComparisionData(
						this.state.currentComparisionTypeOption.value as string
					)
				)
					.then(resp => this.setState({ data_heatmap: resp.data }))
					.catch(_ => browserHistory.push(ROUTE_ERROR))
					.finally(() =>
						this.setState({ is_fetching_data_comparision: false })
					);
			}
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
			currentGeneOption: this.state.data_mapGenePathway.filter(
				option => option.value === value
			)[0]
		});

	handleHeatmapClick = (pathwayId: string, tumorType: string) =>
		this.setState(
			{
				currentPathwayId: pathwayId,
				currentTumorType: tumorType
			},
			() => this.route_HeatmapImage()
		);

	route_Heatmap = () => browserHistory.push(ROUTE_HEATMAP);
	route_HeatmapImage = () =>
		browserHistory.push(
			routeInfo(
				this.state.currentComparisionTypeOption.value as string,
				this.state.currentPathwayId,
				this.state.currentTumorType
			)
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
					<Grid.Row centered>
						<GridColumn>
							<>
								<div ref={this.myRef} />
								<ImageBarplot
									comparisionType={
										this.state.currentComparisionTypeOption
											.value as string
									}
									pathwayId={this.state.currentPathwayId}
									tumorType={this.state.currentTumorType}
								/>
							</>
						</GridColumn>
					</Grid.Row>
				)}
			</>
		) : (
			<Dimmer active page>
				<Loader size="big" />
			</Dimmer>
		);
	}
}
