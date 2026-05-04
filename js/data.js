const DataService = {
    allQuestions: [],

    loadData: async () => {
        try {
            const response = await fetch('./soal.json');
            const data = await response.json();
            DataService.allQuestions = data;
            return true;
        } catch (error) {
            console.error("Gagal memuat soal.json:", error);
            return false;
        }
    },

    getQuestions: (category, limit) => {
        let filtered = DataService.allQuestions;
        if (category !== 'Campuran') {
            filtered = filtered.filter(q => q.category.toLowerCase().includes(category.toLowerCase()));
        }
        
        // Shuffle and slice
        const shuffled = Utils.shuffleArray([...filtered]);
        return shuffled.slice(0, parseInt(limit, 10));
    }
};
