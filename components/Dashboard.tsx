
import React, { useState } from 'react';
import useMockDataStream from '../hooks/useMockDataStream';
import { SiteType, SolarSiteData, TreeSiteData } from '../types';
import SiteCard from './SiteCard';
import CreditWallet from './CreditWallet';
import { SunIcon, TreeIcon } from './icons';
import { getAiInsight } from '../services/geminiService';

const Dashboard: React.FC = () => {
  const { solarData, treeData, userData, addTransaction } = useMockDataStream();
  const [solarInsight, setSolarInsight] = useState<string>('');
  const [treeInsight, setTreeInsight] = useState<string>('');
  const [isSolarLoading, setIsSolarLoading] = useState<boolean>(false);
  const [isTreeLoading, setIsTreeLoading] = useState<boolean>(false);

  const totalCredits = userData.solarCredits + userData.carbonCredits;
  const pricePerSolarCredit = 50; // $50 per credit
  const pricePerCarbonCredit = 20; // $20 per credit
  const monetaryValue = (userData.solarCredits * pricePerSolarCredit) + (userData.carbonCredits * pricePerCarbonCredit);

  const handleGetInsight = async (siteType: SiteType) => {
    if (siteType === SiteType.SOLAR) {
      setIsSolarLoading(true);
      setSolarInsight('');
      try {
        const insight = await getAiInsight(siteType, solarData);
        setSolarInsight(insight);
      } catch (error) {
        console.error("Error getting solar insight:", error);
        setSolarInsight('Could not fetch insight at this time.');
      } finally {
        setIsSolarLoading(false);
      }
    } else {
      setIsTreeLoading(true);
      setTreeInsight('');
      try {
        const insight = await getAiInsight(siteType, treeData);
        setTreeInsight(insight);
      } catch (error) {
        console.error("Error getting tree insight:", error);
        setTreeInsight('Could not fetch insight at this time.');
      } finally {
        setIsTreeLoading(false);
      }
    }
  };

  const solarDataPoints = [
    { label: 'Power', value: `${solarData.power.toFixed(2)} W`, unit: '' },
    { label: 'Voltage', value: `${solarData.voltage.toFixed(2)} V`, unit: '' },
    { label: 'Current', value: `${solarData.current.toFixed(2)} A`, unit: '' },
    { label: 'Temp', value: `${solarData.temperature.toFixed(1)} °C`, unit: '' },
  ];

  const treeDataPoints = [
    { label: 'Soil Moisture', value: `${treeData.soilMoisture.toFixed(1)} %`, unit: '' },
    { label: 'CO₂ Level', value: `${treeData.co2.toFixed(0)} ppm`, unit: '' },
    { label: 'Temp', value: `${treeData.temperature.toFixed(1)} °C`, unit: '' },
    { label: 'Humidity', value: `${treeData.humidity.toFixed(1)} %`, unit: '' },
  ];

  return (
    <div className="space-y-8">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card p-6 rounded-xl shadow-sm flex flex-col items-center justify-center">
          <h3 className="text-lg font-medium text-text-secondary">Total Credits Earned</h3>
          <p className="text-4xl font-bold text-primary mt-2">{totalCredits.toFixed(4)}</p>
        </div>
        <div className="bg-card p-6 rounded-xl shadow-sm flex flex-col items-center justify-center">
          <h3 className="text-lg font-medium text-text-secondary">Monetary Value</h3>
          <p className="text-4xl font-bold text-primary mt-2">${monetaryValue.toFixed(2)}</p>
        </div>
        <div className="bg-card p-6 rounded-xl shadow-sm flex flex-col items-center justify-center">
          <h3 className="text-lg font-medium text-text-secondary">Live Status</h3>
          <div className="flex items-center space-x-2 mt-3">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            <p className="text-xl font-semibold text-green-600">Online</p>
          </div>
        </div>
      </div>

      {/* Monitoring Sites and Wallet */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
          <SiteCard
            title="Solar Site Node"
            icon={<SunIcon className="w-8 h-8 text-secondary" />}
            credits={solarData.credits}
            creditType="Solar Credits"
            dataPoints={solarDataPoints}
            onGetInsight={() => handleGetInsight(SiteType.SOLAR)}
            insight={solarInsight}
            isInsightLoading={isSolarLoading}
          />
          <SiteCard
            title="Tree Site Node"
            icon={<TreeIcon className="w-8 h-8 text-primary" />}
            credits={treeData.credits}
            creditType="Carbon Credits"
            dataPoints={treeDataPoints}
            onGetInsight={() => handleGetInsight(SiteType.TREE)}
            insight={treeInsight}
            isInsightLoading={isTreeLoading}
          />
        </div>
        <div className="lg:col-span-1">
          <CreditWallet user={userData} onTransaction={addTransaction} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
