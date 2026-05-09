import { Component, ElementRef, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import * as d3 from 'd3';

@Component({
  selector: 'app-brackets',
  standalone: true,
  imports: [],
  templateUrl: './brackets.component.html',
  styleUrl: './brackets.component.scss'
})
export class BracketsComponent implements AfterViewInit {
  @ViewChild('bracketContainer', { static: false }) bracketContainer!: ElementRef;

  // Mock Bracket Data
  private bracketData = {
    name: "Final",
    competitor: "Alex Johnson (Gold)",
    children: [
      {
        name: "Semifinal 1",
        competitor: "Alex Johnson",
        children: [
          { name: "Quarter 1", competitor: "Alex Johnson" },
          { name: "Quarter 2", competitor: "Mike Tyson" }
        ]
      },
      {
        name: "Semifinal 2",
        competitor: "John Doe",
        children: [
          { name: "Quarter 3", competitor: "John Doe" },
          { name: "Quarter 4", competitor: "Bruce Lee" }
        ]
      }
    ]
  };

  ngAfterViewInit(): void {
    this.renderBracket();
  }

  private renderBracket(): void {
    const element = this.bracketContainer.nativeElement;
    d3.select(element).selectAll('*').remove();

    const width = 800;
    const height = 400;
    const margin = { top: 20, right: 120, bottom: 20, left: 120 };

    const svg = d3.select(element)
      .append('svg')
      .attr('width', '100%')
      .attr('height', height)
      .attr('viewBox', `0 0 ${width} ${height}`)
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    const root = d3.hierarchy(this.bracketData);
    
    // D3 Tree Layout
    const treeLayout = d3.tree().size([height - margin.top - margin.bottom, width - margin.left - margin.right]);
    treeLayout(root as any);

    // Links (Neon Paths)
    svg.selectAll('.link')
      .data(root.links())
      .enter()
      .append('path')
      .attr('class', 'link')
      .attr('fill', 'none')
      .attr('stroke', '#10b981')
      .attr('stroke-width', 2)
      .attr('stroke-opacity', 0.6)
      .attr('filter', 'drop-shadow(0 0 4px rgba(16,185,129,0.8))')
      .attr('d', d3.linkHorizontal()
        .x((d: any) => d.y)
        .y((d: any) => d.x) as any
      );

    // Nodes
    const node = svg.selectAll('.node')
      .data(root.descendants())
      .enter()
      .append('g')
      .attr('class', 'node')
      .attr('transform', (d: any) => `translate(${d.y},${d.x})`);

    // Node Circles
    node.append('circle')
      .attr('r', 6)
      .attr('fill', '#0f172a')
      .attr('stroke', '#10b981')
      .attr('stroke-width', 2)
      .attr('filter', 'drop-shadow(0 0 5px rgba(16,185,129,1))');

    // Node Text (Competitor Name)
    node.append('text')
      .attr('dy', -10)
      .attr('x', (d: any) => d.children ? -8 : 8)
      .style('text-anchor', (d: any) => d.children ? 'end' : 'start')
      .style('fill', '#f8fafc')
      .style('font-size', '12px')
      .style('font-family', 'sans-serif')
      .text((d: any) => d.data.competitor);

    // Node Text (Match Phase)
    node.append('text')
      .attr('dy', 14)
      .attr('x', (d: any) => d.children ? -8 : 8)
      .style('text-anchor', (d: any) => d.children ? 'end' : 'start')
      .style('fill', '#94a3b8')
      .style('font-size', '10px')
      .style('font-family', 'sans-serif')
      .text((d: any) => d.data.name);
  }
}
