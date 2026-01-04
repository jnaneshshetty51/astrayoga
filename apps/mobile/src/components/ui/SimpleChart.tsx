import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
} from 'react-native';
import Svg, { Path, Circle, Text as SvgText, Line, Rect } from 'react-native-svg';
import { colors, spacing, typography } from '../../theme';
import { Card } from './Card';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CHART_WIDTH = SCREEN_WIDTH - (spacing.lg * 2);
const CHART_HEIGHT = 200;
const PADDING = spacing.lg;

export interface ChartDataPoint {
  label: string;
  value: number;
  color?: string;
}

export interface SimpleChartProps {
  data: ChartDataPoint[];
  title?: string;
  type?: 'line' | 'bar';
  showGrid?: boolean;
  style?: any;
}

export function SimpleChart({
  data,
  title,
  type = 'line',
  showGrid = true,
  style,
}: SimpleChartProps) {
  if (!data || data.length === 0) {
    return (
      <Card style={[styles.container, style]}>
        {title && <Text style={styles.title}>{title}</Text>}
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No data available</Text>
        </View>
      </Card>
    );
  }

  const maxValue = Math.max(...data.map(d => d.value));
  const minValue = Math.min(...data.map(d => d.value));
  const range = maxValue - minValue || 1;
  const chartInnerWidth = CHART_WIDTH - (PADDING * 2);
  const chartInnerHeight = CHART_HEIGHT - (PADDING * 2);
  const stepX = chartInnerWidth / (data.length - 1 || 1);
  const stepY = chartInnerHeight / 5;

  const getX = (index: number) => PADDING + (index * stepX);
  const getY = (value: number) => PADDING + chartInnerHeight - ((value - minValue) / range) * chartInnerHeight;

  // Generate grid lines
  const gridLines = [];
  if (showGrid) {
    for (let i = 0; i <= 5; i++) {
      const y = PADDING + (i * stepY);
      const value = maxValue - (i * (range / 5));
      gridLines.push({ y, value });
    }
  }

  // Generate path for line chart
  let path = '';
  if (type === 'line' && data.length > 0) {
    data.forEach((point, index) => {
      const x = getX(index);
      const y = getY(point.value);
      if (index === 0) {
        path += `M ${x} ${y}`;
      } else {
        path += ` L ${x} ${y}`;
      }
    });
  }

  return (
    <Card style={[styles.container, style]}>
      {title && <Text style={styles.title}>{title}</Text>}
      <View style={styles.chartContainer}>
        <Svg width={CHART_WIDTH} height={CHART_HEIGHT}>
          {/* Grid lines */}
          {showGrid && gridLines.map((line, index) => (
            <React.Fragment key={index}>
              <Line
                x1={PADDING}
                y1={line.y}
                x2={CHART_WIDTH - PADDING}
                y2={line.y}
                stroke={colors.border.light}
                strokeWidth={1}
                strokeDasharray="4,4"
              />
              <SvgText
                x={PADDING - spacing.sm}
                y={line.y + 4}
                fontSize={10}
                fill={colors.text.secondary}
                textAnchor="end"
              >
                {Math.round(line.value)}
              </SvgText>
            </React.Fragment>
          ))}

          {/* Chart content */}
          {type === 'line' && (
            <>
              <Path
                d={path}
                fill="none"
                stroke={colors.sage[600]}
                strokeWidth={2}
              />
              {data.map((point, index) => {
                const x = getX(index);
                const y = getY(point.value);
                return (
                  <Circle
                    key={index}
                    cx={x}
                    cy={y}
                    r={4}
                    fill={colors.sage[600]}
                  />
                );
              })}
            </>
          )}

          {type === 'bar' && data.map((point, index) => {
            const x = getX(index);
            const barWidth = stepX * 0.6;
            const barHeight = chartInnerHeight - (getY(point.value) - PADDING);
            const barY = getY(point.value);
            const barTop = barY - barHeight;
            return (
              <Rect
                key={index}
                x={x - barWidth / 2}
                y={barTop}
                width={barWidth}
                height={barHeight}
                fill={point.color || colors.sage[500]}
              />
            );
          })}

          {/* Labels */}
          {data.map((point, index) => {
            const x = getX(index);
            return (
              <SvgText
                key={index}
                x={x}
                y={CHART_HEIGHT - spacing.xs}
                fontSize={10}
                fill={colors.text.secondary}
                textAnchor="middle"
              >
                {point.label}
              </SvgText>
            );
          })}
        </Svg>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.md,
  },
  title: {
    ...typography.h3,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  chartContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyState: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  emptyText: {
    ...typography.body,
    color: colors.text.secondary,
  },
});

